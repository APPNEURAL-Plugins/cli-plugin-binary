export default {
  command: "binary octal-to-hex",
  description: "Convert octal digits into hexadecimal",
  async action(args) {
    console.log("[Binary] Running octal-to-hex with args:", args);
    const octal = args.join("").replace(/[^0-7]/g, "");
    if (!octal) {
      console.log("Provide octal digits (0-7).");
      return;
    }
    const decimal = parseInt(octal, 8);
    console.log(`[Binary] Result: ${decimal.toString(16)}`);
  }
};
