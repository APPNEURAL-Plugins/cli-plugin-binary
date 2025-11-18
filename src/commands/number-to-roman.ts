export default {
  command: "binary number-to-roman",
  description: "Convert decimal number to Roman numerals",
  async action(args) {
    console.log("[Binary] Running number-to-roman with args:", args);
    const num = Number(args[0]);
    if (!Number.isInteger(num) || num <= 0 || num >= 4000) {
      console.log("Provide an integer between 1 and 3999.");
      return;
    }
    const map = [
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
      [1, "I"]
    ];
    let remainder = num;
    let roman = "";
    for (const [value, symbol] of map) {
      while (remainder >= value) {
        roman += symbol;
        remainder -= value;
      }
    }
    console.log(`[Binary] Result: ${roman}`);
  }
};
