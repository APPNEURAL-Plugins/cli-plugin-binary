export default {
  command: "binary hex-to-text",
  description: "Decode hexadecimal into plain text",
  async action(args: any[]): Promise<void> {
    console.log("[Binary] Running hex-to-text", args);
    const input = args.join(" ").trim();
    if (!input) {
      console.log("[Binary] Provide space-separated hex values to decode.");
      return;
    }
    const output = input
      .split(/[\s,]+/)
      .filter(Boolean)
      .map((chunk: string) => String.fromCharCode(parseInt(chunk, 16) || 0))
      .join("");
    console.log(`[Binary] Input: ${input}`);
    console.log(`[Binary] Output: ${output}`);
    console.log("[Binary] Steps: 1. Split input into hex tokens. 2. Parse each token as base-16 and convert to characters.");
  },
};
