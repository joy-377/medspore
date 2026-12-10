import fs from 'node:fs';
import path from 'node:path';

function jpegSize(header) {
  let cursor = 2;
  while (cursor + 9 < header.length && header[cursor] === 0xff) {
    while (header[cursor] === 0xff) cursor++;
    const marker = header[cursor++];
    if (marker === 0xda || marker === 0xd9) break;
    if (cursor + 8 > header.length) break;
    const length = header.readUInt16BE(cursor);
    if (length < 2) break;
    if ([0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf].includes(marker)) {
      return [header.readUInt16BE(cursor+5),header.readUInt16BE(cursor+3)];
    }
    cursor += length;
  }
}

function imageSize(header, extension) {
  if (extension === '.png' && header.length >= 24 && header.toString('ascii',12,16)==='IHDR') {
    return [header.readUInt32BE(16),header.readUInt32BE(20)];
  }
  if (['.jpg','.jpeg'].includes(extension)) return jpegSize(header);
  if (extension === '.webp' && header.length >= 30) {
    const kind=header.toString('ascii',12,16);
    if (kind==='VP8X') return [1+header.readUIntLE(24,3),1+header.readUIntLE(27,3)];
    if (kind==='VP8 ') return [header.readUInt16LE(26)&0x3fff,header.readUInt16LE(28)&0x3fff];
    if (kind==='VP8L') {
      const bits=header.readUInt32LE(21);
      return [1+(bits&0x3fff),1+((bits>>>14)&0x3fff)];
    }
  }
  if (extension === '.svg') {
    const tag=header.toString('utf8').match(/<svg\b[^>]*>/i)?.[0] || '';
    const viewBox=tag.match(/\bviewBox=["']([^"']+)["']/i)?.[1].trim().split(/[\s,]+/).map(Number);
    const width=Number(tag.match(/\bwidth=["'](\d+)(?:px)?["']/i)?.[1]);
    const height=Number(tag.match(/\bheight=["'](\d+)(?:px)?["']/i)?.[1]);
    return width&&height ? [width,height] : viewBox?.slice(2);
  }
}

export function assetDimensions(root) {
  const cache=new Map();
  const header=Buffer.alloc(128*1024);
  return source => {
    if (cache.has(source)) return cache.get(source);
    const filename=path.join(root,source);
    const file=fs.openSync(filename,'r');
    let size;
    try {
      size=imageSize(header.subarray(0,fs.readSync(file,header,0,header.length,0)),path.extname(filename).toLowerCase());
    } finally {
      fs.closeSync(file);
    }
    const dimensions=size?.length===2&&size.every(value=>Number.isFinite(value)&&value>=1)
      ? size.map(Math.round) : undefined;
    cache.set(source,dimensions);
    return dimensions;
  };
}
