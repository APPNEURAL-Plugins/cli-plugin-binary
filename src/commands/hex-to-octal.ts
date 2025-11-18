export default {
  command: "binary hex-to-octal",
  description: "Convert hexadecimal input into octal",
  async action(args) {
    console.log("[Binary] Running hex-to-octal with args:", args);
    const hex = args.join("").replace(/[^0-9a-f]/gi, "");
    if (!hex) {
      console.log("Provide hexadecimal digits to convert.");
      return;
    }
    const decimal = parseInt(hex, 16);
    console.log(`[Binary] Result: ${decimal.toString(8)}`);
  }
};
