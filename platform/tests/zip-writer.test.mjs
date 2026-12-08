import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, mkdir, writeFile, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {crc32} from 'node:zlib';
import path from 'node:path';
import {writeZip} from '../scripts/zip-writer.mjs';

test('打包生成标准 PKZIP，而不是扩展名为 .zip 的 tar', async () => {
  const root = await mkdtemp(path.join(tmpdir(), 'camp-zip-'));
  try {
    const folder = 'bundle';
    await mkdir(path.join(root, folder, 'sub'), {recursive: true});
    const a = Buffer.from('hello 团团'), b = Buffer.from('second file');
    await writeFile(path.join(root, folder, 'a.txt'), a);
    await writeFile(path.join(root, folder, 'sub', 'b.txt'), b);
    const archive = path.join(root, 'out.zip');
    assert.equal(await writeZip(archive, folder, root), 2);

    const buf = await readFile(archive);
    assert.equal(buf.readUInt32LE(0), 0x04034b50, '开头必须是 PK 本地文件头');
    assert.equal(buf.readUInt16LE(6) & 0x0800, 0x0800, '文件名应标记为 UTF-8');
    assert.equal(buf.readUInt16LE(8), 0, 'store 模式');
    assert.equal(buf.readUInt32LE(14), crc32(a) >>> 0, 'CRC32 应与内容一致');
    const nameLength = buf.readUInt16LE(26);
    assert.equal(buf.toString('utf8', 30, 30 + nameLength), 'bundle/a.txt');

    let eocd = -1;
    for (let i = buf.length - 22; i >= 0; i--) if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
    assert.ok(eocd >= 0, '应存在中央目录结束记录');
    assert.equal(buf.readUInt16LE(eocd + 8), 2);
    assert.equal(buf.readUInt16LE(eocd + 10), 2);
    assert.equal(buf.readUInt32LE(buf.readUInt32LE(eocd + 16)), 0x02014b50, '中央目录头有效');
  } finally {
    await rm(root, {recursive: true, force: true});
  }
});
