import { distanceField } from '~/liquid/distance-field';
import { clamp, range } from '~/utils/math';
import { patch } from '~/utils/patch';

import type { DistanceField, View } from '~/liquid/types';

/** The widest a word is measured at, in pixels. */
const WIDEST = 960;

const textNodes = (node: Node): readonly Text[] =>
  node instanceof Text ? [node] : [...node.childNodes].flatMap(textNodes);

/** Every visible letter with the box the browser put it in. */
const lettersIn = (node: Text): readonly { letter: string; box: DOMRect }[] =>
  range(node.length)
    .filter(index => node.data[index]!.trim())
    .map(index => {
      const span = document.createRange();

      span.setStart(node, index);
      span.setEnd(node, index + 1);

      return { letter: node.data[index]!, box: span.getBoundingClientRect() };
    });

/** Draws the glyphs where the browser put them. */
function traceWord(context: CanvasRenderingContext2D, word: Element, origin: DOMRect): void {
  const { fontWeight, fontSize, fontFamily, textTransform } = getComputedStyle(word);

  patch(context, { font: `${fontWeight} ${fontSize} ${fontFamily}` });

  const { fontBoundingBoxAscent: ascent, fontBoundingBoxDescent: descent } = context.measureText('H');

  textNodes(word)
    .flatMap(lettersIn)
    .forEach(({ letter, box }) => {
      const baseline = box.top + (box.height - ascent - descent) / 2 + ascent;

      context.fillText(
        textTransform === 'uppercase' ? letter.toUpperCase() : letter,
        box.left - origin.left,
        baseline - origin.top
      );
    });
}

/** The lettering next to a window's mark as a distance field, or null when there is none. */
export function measureLettering({ mark, width, height }: View): DistanceField | null {
  const word = mark.parentElement?.querySelector('[data-lettering]');

  if (!word || !width) return null;

  const share = Math.min(0.5, WIDEST / width);
  const size = { width: Math.ceil(width * share), height: Math.ceil(height * share) };
  const canvas = Object.assign(document.createElement('canvas'), size);
  const context = canvas.getContext('2d', { willReadFrequently: true })!;

  context.setTransform(size.width / width, 0, 0, size.height / height, 0, 0);
  traceWord(context, word, mark.getBoundingClientRect());

  // Scaled so that big and small words get outlines of the same character.
  const unit = clamp(parseFloat(getComputedStyle(word).fontSize) * 0.3, 17, 66) / 48;
  const { data } = context.getImageData(0, 0, size.width, size.height);

  return { ...size, unit, data: distanceField(data, size.width, size.height, 1 / (unit * share)) };
}
