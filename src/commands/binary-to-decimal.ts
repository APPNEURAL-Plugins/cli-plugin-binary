export default {
  command: "binary binary-to-decimal",
  description: "Parse binary string into decimal",
  async action(args) {
    console.log("[Binary] Running binary-to-decimal with args:", args);
    const bits = args.join("");
    if (!bits.match(/^[01]+$/)) {
      console.log("Provide binary digits (0/1 only).");
      return;
    }
    console.log(`[Binary] Result: ${parseInt(bits, 2)}`);
  }
};
