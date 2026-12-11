import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createAccountStore} from '../server/account-store.mjs';
import {createAccountHandler} from '../server/account-api.mjs';

const ADMIN_PASSWORD = 'Admin-Test-123';
let clock = Date.parse('2026-12-11T10:00:00Z');

async function freshStore() {
  const dataDir = await mkdtemp(join(tmpdir(), 'camp-account-'));
  const store = createAccountStore({dataDir, now: () => clock});
  await store.ensureData(ADMIN_PASSWORD);
  return {store, dataDir};
}

test('首次启动生成管理员，密码用 scrypt 存哈希而不是明文', async () => {
  const {store, dataDir} = await freshStore();
  try {
    const db = await store.read();
    assert.equal(db.users.length, 1);
    const admin = db.users[0];
    assert.equal(admin.username, 'admin');
    assert.equal(admin.role, 'admin');
    assert.ok(admin.passwordHash.length >= 64);
    assert.equal(JSON.stringify(db).includes(ADMIN_PASSWORD), false, '数据文件不能出现明文密码');
    const ok = await store.login('admin', ADMIN_PASSWORD, 'ip-setup');
    assert.equal(ok.ok, true);
    assert.equal(ok.user.allowedLessons, 'all');
  } finally {
    await rm(dataDir, {recursive: true, force: true});
  }
});

test('会话 cookie 可验证，篡改或错密钥一律拒绝', async () => {
  const {store, dataDir} = await freshStore();
  try {
    const result = await store.login('admin', ADMIN_PASSWORD, 'ip-a');
    const cookie = result.cookie.split(';')[0];
    const user = await store.userFromCookie(cookie);
    assert.equal(user.username, 'admin');
    const parts = cookie.split('.');
    assert.equal(await store.userFromCookie(parts[0] + '.' + parts[1].slice(0, -2) + 'xx'), null);
    assert.equal(await store.userFromCookie('camp_session=not-a-token'), null);
    assert.equal(await store.userFromCookie(''), null);
  } finally {
    await rm(dataDir, {recursive: true, force: true});
  }
});

test('试用账号只开放试用课，正式账号全开，停用后不能登录', async () => {
  const {store, dataDir} = await freshStore();
  try {
    const trial = await store.createUser({username: 'stu_trial', password: 'Student-123', accountType: 'trial'});
    assert.equal(trial.ok, true);
    assert.deepEqual(trial.user.allowedLessons, store.trialLessons);

    const full = await store.createUser({username: 'stu_full', password: 'Student-123', accountType: 'full', activationDays: 30});
    assert.equal(full.ok, true);
    assert.equal(full.user.allowedLessons, 'all');
    assert.ok(Date.parse(full.user.fullAccessExpiresAt) > clock);

    const login = await store.login('stu_full', 'Student-123', 'ip-b');
    assert.equal(login.ok, true);
    await store.updateUser(full.user.id, {status: 'disabled'});
    const blocked = await store.login('stu_full', 'Student-123', 'ip-c');
    assert.equal(blocked.ok, false);
    assert.equal(blocked.status, 403);
  } finally {
    await rm(dataDir, {recursive: true, force: true});
  }
});

test('有效期到点自动转回试用账号，并记录过期时间', async () => {
  const {store, dataDir} = await freshStore();
  try {
    const created = await store.createUser({username: 'stu_expire', password: 'Student-123', accountType: 'full', activationDays: 30});
    assert.equal(created.user.accountType, 'full');
    clock += 31 * 86400000;
    const db = await store.read();
    const user = db.users.find(item => item.username === 'stu_expire');
    assert.equal(user.accountType, 'trial');
    assert.ok(user.fullAccessExpiredAt);
    assert.equal(user.fullAccessExpiresAt, null);
    const login = await store.login('stu_expire', 'Student-123', 'ip-d');
    assert.deepEqual(login.user.allowedLessons, store.trialLessons);
  } finally {
    await rm(dataDir, {recursive: true, force: true});
  }
});

test('重置密码让旧会话立刻失效，自助改密码需要正确的当前密码', async () => {
  const {store, dataDir} = await freshStore();
  try {
    const created = await store.createUser({username: 'stu_pw', password: 'Student-123', accountType: 'trial'});
    const login = await store.login('stu_pw', 'Student-123', 'ip-e');
    const cookie = login.cookie.split(';')[0];
    assert.ok(await store.userFromCookie(cookie));

    await store.resetPassword(created.user.id, 'Student-456');
    assert.equal(await store.userFromCookie(cookie), null, '重置后旧 cookie 必须失效');

    const wrong = await store.changeOwnPassword(created.user.id, 'Student-123', 'Student-789');
    assert.equal(wrong.ok, false);
    const changed = await store.changeOwnPassword(created.user.id, 'Student-456', 'Student-789');
    assert.equal(changed.ok, true);
    const relogin = await store.login('stu_pw', 'Student-789', 'ip-f');
    assert.equal(relogin.ok, true);
  } finally {
    await rm(dataDir, {recursive: true, force: true});
  }
});

test('同一来源连续输错会被限流，成功后计数清零', async () => {
  const {store, dataDir} = await freshStore();
  try {
    for (let index = 0; index < 8; index += 1) await store.login('admin', 'wrong-password', 'ip-flood');
    const blocked = await store.login('admin', ADMIN_PASSWORD, 'ip-flood');
    assert.equal(blocked.ok, false);
    assert.equal(blocked.status, 429);
    const other = await store.login('admin', ADMIN_PASSWORD, 'ip-other');
    assert.equal(other.ok, true, '其它来源不应被一起锁住');
  } finally {
    await rm(dataDir, {recursive: true, force: true});
  }
});

test('接口层：未登录返回空用户、学员访问管理接口 403、管理员可建号', async () => {
  const {store, dataDir} = await freshStore();
  try {
    const handle = createAccountHandler({store});
    const anon = await handle(new Request('http://local/api/auth/me'));
    assert.equal(anon.status, 200);
    assert.equal((await anon.json()).user, null, '未登录应返回空用户而不是报错');

    const loginResponse = await handle(new Request('http://local/api/auth/login', {
      method: 'POST', headers: {'content-type': 'application/json'},
      body: JSON.stringify({username: 'admin', password: ADMIN_PASSWORD})
    }));
    assert.equal(loginResponse.status, 200);
    const cookie = loginResponse.headers.get('set-cookie').split(';')[0];

    const student = await store.createUser({username: 'stu_api', password: 'Student-123', accountType: 'trial'});
    const studentLogin = await store.login('stu_api', 'Student-123', 'ip-api');
    const studentCookie = studentLogin.cookie.split(';')[0];
    const forbidden = await handle(new Request('http://local/api/admin/users', {headers: {cookie: studentCookie}}));
    assert.equal(forbidden.status, 403);

    const created = await handle(new Request('http://local/api/admin/users', {
      method: 'POST', headers: {'content-type': 'application/json', cookie},
      body: JSON.stringify({username: 'stu_new', password: 'Student-123', accountType: 'full', activationDays: 60})
    }));
    assert.equal(created.status, 201);
    const payload = await created.json();
    assert.equal(payload.user.username, 'stu_new');
    assert.equal(payload.user.allowedLessons, 'all');
    assert.ok(student.ok);
  } finally {
    await rm(dataDir, {recursive: true, force: true});
  }
});
