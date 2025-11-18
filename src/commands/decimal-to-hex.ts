export default {
  command: "binary decimal-to-hex",
  description: "Convert decimal numbers to hexadecimal",
  async action(args) {
    console.log("[Binary] Running decimal-to-hex with args:", args);
    const value = Number(args[0]);
    if (Number.isNaN(value)) {
      console.log("Provide a decimal number to convert.");
      return;
    }
    console.log(`[Binary] Result: ${value.toString(16)}`);
  }
};
