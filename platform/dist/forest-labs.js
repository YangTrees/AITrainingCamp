import {escapeHtml as e} from './state.js';

const W = 9, H = 7;

export const forestRuleRows = [
  ['玩家是谁', '我来控团团的团团，旁边跟着点点。'],
  ['怎么操作', '按方向键移动，靠近纸团怪会自动发射星光弹。'],
  ['怎样算赢', '收齐五颗星，再走到右下角的星门。'],
  ['怎样算输', '三颗心用完，或者倒计时结束。'],
];

export function emptyGrid() {
  const g = Array.from({length: W * H}, () => '');
  g[3] = 'start';
  g[5] = 'star';
  g[14] = 'stone';
  g[20] = 'star';
  g[29] = 'stone';
  g[33] = 'star';
  g[40] = 'stone';
  g[52] = 'star';
  g[62] = 'gate';
  return g;
}

export function gridReport(grid) {
  const g = [...grid];
  const start = g.indexOf('start');
  if (start < 0) return {ok: false, message: '先摆一个起点，才知道从哪儿出发。'};
  const walk = i => g[i] !== 'stone';
  const seen = new Set([start]);
  const queue = [start];
  while (queue.length) {
    const i = queue.shift();
    const x = i % W, y = Math.floor(i / W);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const j = ny * W + nx;
      if (seen.has(j) || !walk(j)) continue;
      seen.add(j);
      queue.push(j);
    }
  }
  const stars = g.map((v, i) => v === 'star' ? i : -1).filter(i => i >= 0);
  const gate = g.findIndex(v => v === 'gate');
  const bad = [];
  if (!stars.length) bad.push('还没有星星，先放几颗');
  else if (stars.some(i => !seen.has(i))) bad.push('有 ' + stars.filter(i => !seen.has(i)).length + ' 颗星星被石头圈住，走不到');
  if (gate < 0) bad.push('还没有星门，最后要走到哪里？');
  else if (!seen.has(gate)) bad.push('星门被石头挡住，走不到');
  if (bad.length) return {ok: false, message: bad.join('；') + '。改一改石头的位置再检查。'};
  return {ok: true, message: '起点能走到 ' + stars.length + ' 颗星星，也能走到星门。再自己走一遍，看看石头是不是真的挡住了。'};
}

function rulesMarkup() {
  return `<h3>我的玩法卡 · 先写规则，再做第一版</h3>
<p class="fl-note">四条都写清楚，再逐条在下面的演示里找到对应的地方，才算把玩法定下来。</p>
<div class="fl-rules">${forestRuleRows.map(([label], i) => `<div class="fl-rule"><label><span>${e(label)}</span><input data-fl-rule="${i}" maxlength="120"></label><label class="fl-seen"><input type="checkbox" data-fl-seen="${i}"> 演示里能找到</label></div>`).join('')}</div>
<div class="fl-actions"><button class="btn" data-fl-rule-check>看看这四条在演示里能不能找到</button></div>
<div class="fl-result" data-fl-result role="status"></div>`;
}

function gridMarkup() {
  return `<h3>我的关卡草图 · 点格子摆东西</h3>
<p class="fl-note">先摆起点和星门，再放石头和星星。石头挡路，星星要都拿得到，才叫走得通。</p>
<div class="fl-tools" data-fl-tools>${[['start', '起点'], ['stone', '石头'], ['star', '星星'], ['gate', '星门'], ['', '擦除']].map(([v, label], i) => `<button class="btn fl-tool" data-fl-paint="${v}" aria-pressed="${i === 0}">${label}</button>`).join('')}</div>
<div class="fl-grid" data-fl-grid role="grid">${Array.from({length: W * H}, (_, i) => `<button class="fl-cell" data-fl-cell="${i}" aria-label="第 ${Math.floor(i / W) + 1} 行第 ${i % W + 1} 列"></button>`).join('')}</div>
<p class="fl-legend"><span data-fl-legend>正在摆：起点</span> · 点一格换一个格子，同一格再点会换位置</p>
<div class="fl-actions"><button class="btn primary" data-fl-check>检查这条路线走不走得通</button><button class="btn" data-fl-reset>换成课堂草图</button></div>
<div class="fl-result" data-fl-result role="status"></div>`;
}

const testFields = [
  ['step', '我怎样操作', '例如：从左边出发，先往上走两格再往右，收第三颗星时碰到石头。'],
  ['expect', '我希望出现', '例如：碰到石头就停下来，不要穿过去。'],
  ['actual', '实际出现', '例如：角色直接穿过石头，星门也没有开。'],
  ['keep', '要保留的正常规则', '例如：收星、扣心、重开都正常。'],
];

function testMarkup() {
  return `<h3>试玩检查卡 · 把发生的事说清楚</h3>
<p class="fl-note">“游戏不好玩”改不动东西；“我怎样操作、希望出现什么、实际出现什么”才能让AI找到地方。</p>
<div class="fl-test">${testFields.map(([k, label, ph]) => `<label class="fl-field"><span>${label}</span><textarea data-fl-test="${k}" rows="2" placeholder="${ph}"></textarea></label>`).join('')}</div>
<div class="fl-actions"><button class="btn primary" data-fl-report>生成给AI的问题描述</button><button class="btn" data-fl-copy>复制这段描述</button></div>
<pre class="fl-report" data-fl-report-out></pre>
<fieldset class="fl-recheck"><legend>改完再查这三件</legend>${[['retry', '用同样的操作重试，问题不再出现'], ['others', '原来能用的玩法（收星、重开）没有坏'], ['file', '下载的文件单独打开也能玩']].map(([k, label]) => `<label class="fl-check"><input type="checkbox" data-fl-recheck="${k}"> ${label}</label>`).join('')}</fieldset>
<div class="fl-result" data-fl-result role="status"></div>`;
}

export function forestLabMarkup(l) {
  if (l.projectId !== 'forest-project') return '';
  const n = l.globalNumber;
  if (![17, 19, 20].includes(n)) return '';
  return `<section class="fl-lab" data-forest-lab data-forest-lesson="${n}">${n === 17 ? rulesMarkup() : n === 19 ? gridMarkup() : testMarkup()}</section>`;
}

function ruleResult(value) {
  const rows = forestRuleRows.map(([label], i) => ({label, text: (value.rules[i] || '').trim(), seen: Boolean(value.seen[i])}));
  const missing = rows.filter(r => !r.text).map(r => r.label);
  const unseen = rows.filter(r => r.text && !r.seen).map(r => r.label);
  if (missing.length) return {ok: false, message: '还没写清：' + missing.join('、') + '。写清了才知道第一版要做出什么。'};
  if (unseen.length) return {ok: false, message: '先在演示里找到这几条，再勾上：' + unseen.join('、') + '。找不到说明这条规则还没做进去。'};
  return {ok: true, message: '四条规则都在演示里找到了。试一次：①按两下方向键，角色动了吗？②捡一颗星，数字加一了吗？③时间到了，会提示失败吗？三个都说得出，就可以请AI做第一版。'};
}

export function gridLayoutText(grid) {
  const g = Array.isArray(grid) ? grid : [];
  const labels = {start: '起点', stone: '石头', star: '星星', gate: '星门'};
  const lines = [];
  for (let y = 0; y < H; y++) {
    const row = [];
    for (let x = 0; x < W; x++) row.push(labels[g[y * W + x]] || '·');
    lines.push('第' + (y + 1) + '行：' + row.join(' '));
  }
  return lines.join('\n');
}

export function reportText(value) {
  const t = value.test || {};
  const get = k => (t[k] || '').trim();
  const lines = [];
  lines.push('我在这一版里这样操作：' + (get('step') || '（还没写操作步骤）'));
  lines.push('我希望出现：' + (get('expect') || '（还没写期待）'));
  lines.push('实际却是：' + (get('actual') || '（还没写实际看到的）'));
  lines.push('请处理这个问题，保留：' + (get('keep') || '（还没有写要保留的正常玩法）'));
  lines.push('改完说明影响范围，给能试玩的版本，我会用同样的操作重试。');
  return lines.join('\n');
}

export function mountForestLab(root, l, value = {}, save = () => {}) {
  const lab = root.querySelector('[data-forest-lab]');
  if (!lab) return () => {};
  const n = l.globalNumber, out = lab.querySelector('[data-fl-result]');
  const state = {
    rules: [...forestRuleRows].map((_, i) => value.rules?.[i] || ''),
    seen: forestRuleRows.map((_, i) => Boolean(value.seen?.[i])),
    grid: Array.isArray(value.grid) && value.grid.length === W * H ? [...value.grid] : emptyGrid(),
    test: {...(value.test || {})},
    recheck: {...(value.recheck || {})},
    paint: 'start',
  };
  const push = () => save({rules: state.rules, seen: state.seen, grid: state.grid, test: state.test, recheck: state.recheck});

  if (n === 17) {
    lab.querySelectorAll('[data-fl-rule]').forEach(input => {
      const i = Number(input.dataset.flRule);
      input.value = state.rules[i];
      input.oninput = () => { state.rules[i] = input.value; push(); };
    });
    lab.querySelectorAll('[data-fl-seen]').forEach(box => {
      const i = Number(box.dataset.flSeen);
      box.checked = state.seen[i];
      box.onchange = () => { state.seen[i] = box.checked; push(); };
    });
    lab.querySelector('[data-fl-rule-check]').onclick = () => {
      const r = ruleResult(state);
      out.dataset.ok = r.ok ? 'yes' : 'no';
      out.textContent = r.message;
    };
  }

  if (n === 19) {
    const grid = lab.querySelector('[data-fl-grid]');
    const legend = lab.querySelector('[data-fl-legend]');
    const icons = {start: '团', stone: '石', star: '★', gate: '门', '': ''};
    const draw = () => {
      state.grid.forEach((v, i) => {
        const cell = grid.querySelector('[data-fl-cell="' + i + '"]');
        cell.dataset.kind = v || 'empty';
        cell.textContent = icons[v] || '';
      });
    };
    draw();
    grid.querySelectorAll('[data-fl-cell]').forEach(cell => {
      cell.onclick = () => {
        const i = Number(cell.dataset.flCell);
        if (state.paint === '') state.grid[i] = '';
        else if (state.paint === 'start' || state.paint === 'gate') {
          const old = state.grid.indexOf(state.paint);
          if (old >= 0) state.grid[old] = '';
          state.grid[i] = state.paint;
        } else state.grid[i] = state.grid[i] === state.paint ? '' : state.paint;
        draw();
        push();
      };
    });
    lab.querySelectorAll('[data-fl-paint]').forEach(btn => {
      btn.onclick = () => {
        state.paint = btn.dataset.flPaint;
        lab.querySelectorAll('[data-fl-paint]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
        legend.textContent = '正在摆：' + (btn.textContent || '擦除');
      };
    });
    lab.querySelector('[data-fl-check]').onclick = () => {
      const r = gridReport(state.grid);
      out.dataset.ok = r.ok ? 'yes' : 'no';
      out.textContent = r.message;
    };
    lab.querySelector('[data-fl-reset]').onclick = () => {
      state.grid = emptyGrid();
      draw();
      push();
      out.textContent = '已换成课堂草图，可以在这上面改。';
      out.dataset.ok = '';
    };
  }

  if (n === 20) {
    lab.querySelectorAll('[data-fl-test]').forEach(input => {
      const k = input.dataset.flTest;
      input.value = state.test[k] || '';
      input.oninput = () => { state.test[k] = input.value; push(); };
    });
    lab.querySelectorAll('[data-fl-recheck]').forEach(box => {
      const k = box.dataset.flRecheck;
      box.checked = Boolean(state.recheck[k]);
      box.onchange = () => { state.recheck[k] = box.checked; push(); };
    });
    const print = () => { lab.querySelector('[data-fl-report-out]').textContent = reportText(state); };
    lab.querySelector('[data-fl-report]').onclick = () => {
      const missing = testFields.filter(([k]) => !(state.test[k] || '').trim()).map(([, label]) => label);
      print();
      out.dataset.ok = missing.length ? 'no' : 'yes';
      out.textContent = missing.length ? '还缺：' + missing.join('、') + '。先照着写，描述才用得上。' : '描述写全了。复制给AI之前，先按同样的操作再试一次，确认问题是能重现的。';
    };
    lab.querySelector('[data-fl-copy]').onclick = async () => {
      print();
      const text = lab.querySelector('[data-fl-report-out]').textContent;
      try {
        await navigator.clipboard.writeText(text);
        out.dataset.ok = 'yes';
        out.textContent = '已复制，可以粘到上面的“我的要求”里。';
      } catch {
        out.dataset.ok = '';
        out.textContent = '浏览器不让直接复制，选中这段文字自己复制一下。';
      }
    };
    const checked = () => Object.values(state.recheck).filter(Boolean).length;
    lab.querySelectorAll('[data-fl-recheck]').forEach(box => {
      const old = box.onchange;
      box.onchange = () => { old(); if (checked() === 3) { out.dataset.ok = 'yes'; out.textContent = '三项都查过，这一版可以交给同学打开试玩了。'; } };
    });
  }

  return () => {};
}
