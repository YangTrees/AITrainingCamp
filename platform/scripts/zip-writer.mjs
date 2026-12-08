/* Minimal standard ZIP writer (store mode), no external tools or dependencies.
   Windows bsdtar's `-a -cf name.zip` writes a TAR despite the .zip extension, which
   unzip / Python zipfile / hosting panels cannot read. This produces a real PKZIP. */
import {readFile, readdir, writeFile} from 'node:fs/promises';
import {crc32} from 'node:zlib';
import path from 'node:path';

async function collect(dir, prefix) {
  const files = [];
  for (const entry of await readdir(dir, {withFileTypes: true})) {
    const full = path.join(dir, entry.name), rel = prefix + '/' + entry.name;
    if (entry.isDirectory()) files.push(...await collect(full, rel));
    else if (entry.isFile()) files.push({full, rel});
  }
  return files;
}

function dosStamp(now = new Date()) {
  const year = Math.max(1980, now.getFullYear());
  return {
    time: (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1),
    date: ((year - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate()
  };
}

export async function writeZip(archive, folder, cwd) {
  const files = await collect(path.join(cwd, folder), folder);
  if (!files.length) throw Error('打包目录是空的：' + folder);
  if (files.length > 65534) throw Error('文件数超过 ZIP 格式上限');
  const {time, date} = dosStamp();
  const parts = [], central = [];
  let offset = 0;
  for (const file of files) {
    const data = await readFile(file.full);
    if (data.length > 0xffffffff) throw Error('单个文件超过 4GB：' + file.rel);
    const name = Buffer.from(file.rel.replace(/\\/g, '/'), 'utf8');
    const crc = crc32(data) >>> 0;
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(0, 8);
    local.writeUInt16LE(time, 10);
    local.writeUInt16LE(date, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(data.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(name.length, 26);
    local.writeUInt16LE(0, 28);
    parts.push(local, name, data);
    const entry = Buffer.alloc(46);
    entry.writeUInt32LE(0x02014b50, 0);
    entry.writeUInt16LE(20, 4);
    entry.writeUInt16LE(20, 6);
    entry.writeUInt16LE(0x0800, 8);
    entry.writeUInt16LE(0, 10);
    entry.writeUInt16LE(time, 12);
    entry.writeUInt16LE(date, 14);
    entry.writeUInt32LE(crc, 16);
    entry.writeUInt32LE(data.length, 20);
    entry.writeUInt32LE(data.length, 24);
    entry.writeUInt16LE(name.length, 28);
    entry.writeUInt16LE(0, 30);
    entry.writeUInt16LE(0, 32);
    entry.writeUInt16LE(0, 34);
    entry.writeUInt16LE(0, 36);
    entry.writeUInt32LE(0, 38);
    entry.writeUInt32LE(offset, 42);
    central.push(Buffer.concat([entry, name]));
    offset += local.length + name.length + data.length;
  }
  const centralSize = central.reduce((sum, part) => sum + part.length, 0);
  if (offset + centralSize > 0xffffffff) throw Error('归档超过 4GB，需要 ZIP64');
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(centralSize, 12);
  end.writeUInt32LE(offset, 16);
  await writeFile(archive, Buffer.concat([...parts, ...central, end]));
  return files.length;
}
