const romanMap = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

const toRoman = (value) => {
  let remainder = value;
  return romanMap
    .map(([num, symbol]) => {
      const count = Math.floor(remainder / num);
      remainder -= count * num;
      return symbol.repeat(count);
    })
    .join("");
};

export default {
  command: "binary number-to-roman",
  description: "Convert decimal numbers to Roman numerals",
  async action(args) {
    console.log("[Binary] Running number-to-roman", args);
    const value = args[0];
    if (!value) {
      console.log("[Binary] Provide a positive integer.");
      return;
    }
    const number = Math.floor(Number(value));
    if (!Number.isFinite(number) || number <= 0) {
      console.log("[Binary] Input must be an integer greater than zero.");
      return;
    }
    const output = toRoman(number);
    console.log(`[Binary] Input: ${number}`);
    console.log(`[Binary] Output: ${output}`);
    console.log("[Binary] Steps: 1. Walk through Roman value pairs. 2. Subtract values while appending symbols.");
  },
};
