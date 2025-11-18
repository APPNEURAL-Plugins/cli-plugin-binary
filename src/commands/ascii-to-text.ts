export default {
  command: "binary ascii-to-text",
  description: "Turn ASCII code list into characters",
  async action(args) {
    console.log("[Binary] Running ascii-to-text with args:", args);
    if (!args.length) {
      console.log("Provide ASCII codes separated by spaces.");
      return;
    }
    const text = args
      .map((code) => parseInt(code, 10))
      .map((value) => (Number.isNaN(value) ? "?" : String.fromCharCode(value)))
      .join("");
    console.log(`[Binary] Result: ${text}`);
  }
};
