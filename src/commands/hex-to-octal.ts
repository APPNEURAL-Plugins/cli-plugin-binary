export default {
  command: "binary hex-to-octal",
  description: "Convert hexadecimal numbers into octal",
  async action(args: any[]): Promise<void> {
    console.log("[Binary] Running hex-to-octal", args);
    const input = args[0];
    if (!input) {
      console.log("[Binary] Provide a hex number.");
      return;
    }
    const decimal = parseInt(input, 16);
    if (Number.isNaN(decimal)) {
      console.log("[Binary] Invalid hexadecimal input.");
      return;
    }
    const output = decimal.toString(8);
    console.log(`[Binary] Input: ${input}`);
    console.log(`[Binary] Output: ${output}`);
    console.log("[Binary] Steps: 1. Parse hex as decimal. 2. Convert decimal to octal.");
  },
};
