// Example texts for /tokenizer. scripts/build-tokenizer-vocab.mjs also reads them to build the
// small bundled vocabulary that keeps these examples working when the full one cannot be
// downloaded, so re-run that script after editing this list.
export const presets = [
  { label: 'Spanish vs English', text: 'El pingüino comió piña en la montaña.\nThe penguin ate pineapple on the mountain.' },
  { label: 'Emoji', text: '🦧 + 🍌 = 🎉\n👨‍👩‍👧 is one emoji made of five code points.\n🇲🇽 is two letters in disguise.' },
  { label: 'Japanese', text: '東京で寿司を食べました。とても美味しかったです。' },
  { label: 'Numbers', text: '1234567 vs 1,234,567 vs 3.14159\n2026-12-18 · $1,299.00 · 0.5%' },
  { label: 'Spaces & case', text: 'hello Hello HELLO\n hello  hello\thello\nhello\n' },
  { label: 'Code', text: 'def square(x):\n    return x ** 2\n\nprint(square(12))' },
  { label: 'Strawberry', text: "How many r's are in strawberry?\ns t r a w b e r r y" },
];
