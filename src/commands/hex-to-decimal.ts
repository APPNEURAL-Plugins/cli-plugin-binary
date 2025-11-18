export default {
  command: "binary hex-to-decimal",
  description: "Convert hexadecimal string into decimal",
  async action(args) {
    console.log("[Binary] Running hex-to-decimal with args:", args);
    const hex = args.join("").replace(/[^0-9a-f]/gi, "");
    if (!hex) {
      console.log("Provide hexadecimal digits.");
      return;
    }
    console.log(`[Binary] Result: ${parseInt(hex, 16)}`);
  }
};
