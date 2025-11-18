const romanValues = {
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1000,
};

const parseRoman = (roman: string): number => {
  let total = 0;
  let last = 0;
  for (let i = roman.length - 1; i >= 0; i -= 1) {
    const symbol = roman[i].toUpperCase();
    const value = romanValues[symbol as keyof typeof romanValues] || 0;
    total += value < last ? -value : value;
    last = value;
  }
  return total;
};

export default {
  command: "binary roman-to-number",
  description: "Convert Roman numerals to decimal",
  async action(args: any[]): Promise<void> {
    console.log("[Binary] Running roman-to-number", args);
    const roman = args.join("").trim();
    if (!roman) {
      console.log("[Binary] Provide a Roman numeral string.");
      return;
    }
    const output = parseRoman(roman);
    console.log(`[Binary] Input: ${roman}`);
    console.log(`[Binary] Output: ${output}`);
    console.log("[Binary] Steps: 1. Iterate from right to left. 2. Add or subtract values depending on order.");
  },
};
