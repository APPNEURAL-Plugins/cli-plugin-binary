export default {
  command: "binary decimal-to-binary",
  description: "Convert decimal numbers to binary",
  async action(args) {
    console.log("[Binary] Running decimal-to-binary with args:", args);
    const value = Number(args[0]);
    if (Number.isNaN(value)) {
      console.log("Provide a valid decimal number.");
      return;
    }
    console.log(`[Binary] Result: ${value.toString(2)}`);
  }
};
