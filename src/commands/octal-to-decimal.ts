export default {
  command: "binary octal-to-decimal",
  description: "Convert octal input into decimal",
  async action(args) {
    console.log("[Binary] Running octal-to-decimal with args:", args);
    const octal = args.join("").replace(/[^0-7]/g, "");
    if (!octal) {
      console.log("Provide octal digits (0-7).");
      return;
    }
    console.log(`[Binary] Result: ${parseInt(octal, 8)}`);
  }
};
