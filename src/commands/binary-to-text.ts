export default {
  command: "binary binary-to-text",
  description: "Convert binary string back into text",
  async action(args) {
    console.log("[Binary] Running binary-to-text with args:", args);
    const input = args.join(" ").trim();
    if (!input) {
      console.log("Provide binary digits separated by spaces.");
      return;
    }
    const tokens = input.includes(" ") ? input.split(/\s+/) : input.match(/.{1,8}/g) || [];
    const chars = tokens.map((token) => {
      const value = parseInt(token, 2);
      return Number.isNaN(value) ? "?" : String.fromCharCode(value);
    });
    console.log(`[Binary] Result: ${chars.join("")}`);
  }
};
