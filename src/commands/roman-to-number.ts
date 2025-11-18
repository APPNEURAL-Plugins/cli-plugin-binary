export default {
  command: "binary roman-to-number",
  description: "Decode Roman numerals into decimal",
  async action(args) {
    console.log("[Binary] Running roman-to-number with args:", args);
    const romanInput = args.join(" ").toUpperCase().replace(/[^IVXLCDM]/g, "");
    if (!romanInput) {
      console.log("Provide a Roman numeral string.");
      return;
    }
    const values = {
      I: 1,
      V: 5,
      X: 10,
      L: 50,
      C: 100,
      D: 500,
      M: 1000
    };
    let total = 0;
    for (let i = 0; i < romanInput.length; i++) {
      const current = values[romanInput[i]];
      const next = values[romanInput[i + 1]] || 0;
      if (current < next) {
        total -= current;
      } else {
        total += current;
      }
    }
    console.log(`[Binary] Result: ${total}`);
  }
};
