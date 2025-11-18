export default {
  command: "binary binary-to-decimal",
  description: "Convert binary strings into decimal",
  async action(args: any[]): Promise<void> {
    console.log("[Binary] Running binary-to-decimal", args);
    const input = args[0];
    if (!input) {
      console.log("[Binary] Supply a binary number.");
      return;
    }
    const output = parseInt(input, 2);
    if (Number.isNaN(output)) {
      console.log("[Binary] Invalid binary input.");
      return;
    }
    console.log(`[Binary] Input: ${input}`);
    console.log(`[Binary] Output: ${output}`);
    console.log("[Binary] Steps: 1. Parse the string as base-2. 2. Output decimal value.");
  },
};
