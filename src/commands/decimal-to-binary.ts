export default {
  command: "binary decimal-to-binary",
  description: "Convert decimal numbers to binary",
  async action(args: any[]): Promise<void> {
    console.log("[Binary] Running decimal-to-binary", args);
    const value = args[0];
    if (!value) {
      console.log("[Binary] Supply a decimal number.");
      return;
    }
    const decimal = Number(value);
    if (Number.isNaN(decimal)) {
      console.log("[Binary] Input is not a valid number.");
      return;
    }
    const output = decimal.toString(2);
    console.log(`[Binary] Input: ${decimal}`);
    console.log(`[Binary] Output: ${output}`);
    console.log("[Binary] Steps: 1. Parse the decimal input. 2. Convert using base-2 string conversion.");
  },
};
