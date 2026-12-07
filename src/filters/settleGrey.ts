import { Image } from '../Image.ts';

export interface SettleGreyOptions {
  /**
   * Size of the square neighbourhood used to settle each pixel. Must be odd.
   * @default `3`
   */
  cellSize?: number;
}

/**
 * Replace each pixel by the most frequent value of its neighbourhood.
 * The neighbourhood is clipped at the image borders: pixels outside of the
 * image are simply not counted. When several values share the highest count,
 * the smallest value wins.
 *
 * This is meant for grey images (each channel is settled independently).
 * @param image - Image to settle.
 * @param options - SettleGreyOptions
 * @returns A new settled image.
 */
export function settleGrey(
  image: Image,
  options: SettleGreyOptions = {},
): Image {
  const { cellSize = 3 } = options;

  if (cellSize < 1) {
    throw new RangeError(
      `Invalid property "cellSize". Must be greater than 0. Received ${cellSize}.`,
    );
  }

  if (cellSize % 2 === 0) {
    throw new RangeError(
      `Invalid property "cellSize". Must be an odd number. Received ${cellSize}.`,
    );
  }

  const halfCellSize = (cellSize - 1) / 2;
  const newImage = Image.createFrom(image);
  const histogram = new Uint32Array(image.maxValue + 1);

  for (let channel = 0; channel < image.channels; channel++) {
    for (let row = 0; row < image.height; row++) {
      for (let column = 0; column < image.width; column++) {
        histogram.fill(0);
        for (
          let cellRow = Math.max(0, row - halfCellSize);
          cellRow <= Math.min(image.height - 1, row + halfCellSize);
          cellRow++
        ) {
          for (
            let cellColumn = Math.max(0, column - halfCellSize);
            cellColumn <= Math.min(image.width - 1, column + halfCellSize);
            cellColumn++
          ) {
            histogram[image.getValue(cellColumn, cellRow, channel)]++;
          }
        }

        let settled = 0;
        let bestCount = 0;
        for (let value = 0; value < histogram.length; value++) {
          // Strict comparison so that the smallest value wins a tie.
          if (histogram[value] > bestCount) {
            bestCount = histogram[value];
            settled = value;
          }
        }

        newImage.setValue(column, row, channel, settled);
      }
    }
  }

  return newImage;
}
