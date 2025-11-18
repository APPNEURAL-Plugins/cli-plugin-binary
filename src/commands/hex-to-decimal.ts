export default {
  command: "binary hex-to-decimal",
  description: "Convert hexadecimal to decimal",
  async action(args: any[]): Promise<void> {
    console.log("[Binary] Running hex-to-decimal", args);
    const input = args[0];
    if (!input) {
      console.log("[Binary] Supply a hex number (without 0x).");
      return;
    }
    const output = parseInt(input, 16);
    if (Number.isNaN(output)) {
      console.log("[Binary] Invalid hexadecimal input.");
      return;
    }
    console.log(`[Binary] Input: ${input}`);
    console.log(`[Binary] Output: ${output}`);
    console.log("[Binary] Steps: 1. Parse as base-16. 2. Emit decimal number.");
  },
};
