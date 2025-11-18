export default {
  command: "binary octal-to-hex",
  description: "Convert octal numbers into hexadecimal",
  async action(args: any[]): Promise<void> {
    console.log("[Binary] Running octal-to-hex", args);
    const input = args[0];
    if (!input) {
      console.log("[Binary] Supply an octal number.");
      return;
    }
    const decimal = parseInt(input, 8);
    if (Number.isNaN(decimal)) {
      console.log("[Binary] Invalid octal input.");
      return;
    }
    const output = decimal.toString(16);
    console.log(`[Binary] Input: ${input}`);
    console.log(`[Binary] Output: ${output}`);
    console.log("[Binary] Steps: 1. Parse octal as decimal. 2. Convert decimal to hex.");
  },
};
