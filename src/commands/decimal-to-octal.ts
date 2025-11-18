export default {
  command: "binary decimal-to-octal",
  description: "Convert decimal input to octal",
  async action(args) {
    console.log("[Binary] Running decimal-to-octal with args:", args);
    const value = Number(args[0]);
    if (Number.isNaN(value)) {
      console.log("Provide a decimal number for conversion.");
      return;
    }
    console.log(`[Binary] Result: ${value.toString(8)}`);
  }
};
