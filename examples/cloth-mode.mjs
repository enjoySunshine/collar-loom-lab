import { createHash } from 'node:crypto';
import { Image } from '../lib/index.js';

function lines(image) {
  const rows = [];
  for (let row = 0; row < image.height; row++) {
    const cells = [];
    for (let column = 0; column < image.width; column++) {
      cells.push(String(image.getValue(column, row, 0)));
    }
    rows.push(cells.join(' '));
  }
  return rows;
}

const smallW = 6;
const smallH = 4;
const smallData = new Uint8Array(smallW * smallH);
for (let i = 0; i < smallData.length; i++) smallData[i] = (i * 3) % 8;
const swatch = new Image(smallW, smallH, { colorModel: 'GREY', data: smallData });
for (const line of lines(swatch.settleGrey())) console.log(line);

const bigW = 28;
const bigH = 16;
const bigData = new Uint8Array(bigW * bigH);
for (let i = 0; i < bigData.length; i++) bigData[i] = (i * 5) % 16;
const bolt = new Image(bigW, bigH, { colorModel: 'GREY', data: bigData });
const laid = bolt.settleGrey();
const view = laid.getRawImage().data;
const raw = Buffer.from(view.buffer, view.byteOffset, view.byteLength);
console.log('cloth', createHash('sha256').update(raw).digest('hex'));
