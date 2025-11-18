export default {
  command: "binary decimal-to-octal",
  description: "Convert decimal numbers into octal",
  async action(args: any[]): Promise<void> {
    console.log("[Binary] Running decimal-to-octal", args);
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
    const output = decimal.toString(8);
    console.log(`[Binary] Input: ${decimal}`);
    console.log(`[Binary] Output: ${output}`);
    console.log("[Binary] Steps: 1. Parse the decimal input. 2. Use base-8 conversion to produce octal.");
  },
};
