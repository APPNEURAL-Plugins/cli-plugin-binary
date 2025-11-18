export default {
  command: "binary octal-to-decimal",
  description: "Convert octal numbers into decimal",
  async action(args: any[]): Promise<void> {
    console.log("[Binary] Running octal-to-decimal", args);
    const input = args[0];
    if (!input) {
      console.log("[Binary] Supply an octal number.");
      return;
    }
    const output = parseInt(input, 8);
    if (Number.isNaN(output)) {
      console.log("[Binary] Invalid octal input.");
      return;
    }
    console.log(`[Binary] Input: ${input}`);
    console.log(`[Binary] Output: ${output}`);
    console.log("[Binary] Steps: 1. Parse as base-8. 2. Output decimal value.");
  },
};
