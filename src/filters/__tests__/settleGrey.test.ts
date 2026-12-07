import { expect, test } from 'vitest';

test('mode of the clipped neighbourhood', () => {
  // Each pixel is (index * 3) % 8, row after row.
  const image = testUtils.createGreyImage([
    [0, 3, 6, 1, 4, 7],
    [2, 5, 0, 3, 6, 1],
    [4, 7, 2, 5, 0, 3],
    [6, 1, 4, 7, 2, 5],
  ]);

  const result = image.settleGrey();

  expect(result).toMatchImageData([
    [0, 0, 3, 6, 1, 1],
    [0, 0, 3, 0, 1, 0],
    [1, 2, 5, 0, 3, 0],
    [1, 4, 7, 2, 5, 0],
  ]);
});

test('ties are settled towards the smallest value', () => {
  const image = testUtils.createGreyImage([
    [1, 2, 1],
    [2, 1, 2],
    [1, 2, 1],
  ]);

  // Every 3x3 neighbourhood (clipped) holds 5 ones and 4 twos.
  expect(image.settleGrey()).toMatchImageData([
    [1, 1, 1],
    [1, 1, 1],
    [1, 1, 1],
  ]);
});

test('invalid cell size', () => {
  const image = testUtils.createGreyImage([[1]]);

  expect(() => image.settleGrey({ cellSize: 2 })).toThrow(RangeError);
  expect(() => image.settleGrey({ cellSize: 0 })).toThrow(RangeError);
});
