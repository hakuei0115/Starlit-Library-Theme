/**
 * Finds where a Chinese title may wrap, so a line break does not split a word.
 *
 * Browsers break Chinese between any two characters. The words are found at build time
 * with Intl.Segmenter, which ships with Node. Its dictionary is not perfect, especially
 * for technical terms, so a few rules keep some pieces together.
 */
const segmenter = new Intl.Segmenter('zh-TW', { granularity: 'word' });

const han = /\p{Script=Han}/u;
const kana = /[\p{Script=Hiragana}\p{Script=Katakana}]/u;
const opening = /[（「『《〈【(“‘]$/;
const closing = /^[：，。、；！？）」』》〉】)”’…:,.!?;\s]/;
/** Particles and suffixes that stay with the word before them. */
const attached = /^(的|了|呢|嗎|器|級|機|性|化|者)$/;
/** Prefixes that stay with the word after them. */
const prefix = /^非$/;
/** Single characters that are words of their own, so they are not merged with neighbours. */
const standalone = /^(的|與|和|及|或|在|是)$/;

/** Japanese also uses Han characters but needs other rules, so it is left to the browser. */
export const isChineseText = (text: string) => han.test(text) && !kana.test(text);

function words(text: string): string[] {
  const result: string[] = [];
  let afterSingle = false;
  let afterPrefix = false;
  for (const { segment } of segmenter.segment(text)) {
    const single = [...segment].length === 1 && han.test(segment) && !standalone.test(segment);
    const previous = result.at(-1);
    // Neighbouring single characters are usually one word the dictionary does not know.
    const join =
      previous !== undefined &&
      han.test(previous.at(-1)!) &&
      (attached.test(segment) ||
        (single && afterSingle) ||
        (afterPrefix && han.test(segment[0]) && !standalone.test(segment)));
    if (join) result[result.length - 1] += segment;
    else result.push(segment);
    afterSingle = single && !attached.test(segment);
    afterPrefix = prefix.test(segment);
  }
  return result;
}

/**
 * Splits a title into pieces; a line may break between two pieces. Breaks are only added
 * next to Chinese characters, because spaces already separate other words.
 */
export function breakableChunks(text: string): string[] {
  const chunks: string[] = [];
  let previous = '';
  for (const word of words(text)) {
    const canBreak =
      previous !== '' &&
      (han.test(previous.at(-1)!) || han.test(word[0])) &&
      !closing.test(word) &&
      !opening.test(previous);
    if (canBreak || chunks.length === 0) chunks.push(word);
    else chunks[chunks.length - 1] += word;
    previous = word;
  }
  return chunks;
}
