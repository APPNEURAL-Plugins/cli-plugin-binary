export default {
  command: "binary binary-to-text",
  description: "Decode binary back into text",
  async action(args: any[]): Promise<void> {
    console.log("[Binary] Running binary-to-text", args);
    const input = args.join(" ").trim();
    if (!input) {
      console.log("[Binary] Provide space-separated binary values to decode.");
      return;
    }
    const chars = input
      .split(/[\s,]+/)
      .filter(Boolean)
      .map((chunk: string) => String.fromCharCode(parseInt(chunk, 2) || 0));
    const output = chars.join("");
    console.log(`[Binary] Input: ${input}`);
    console.log(`[Binary] Output: ${output}`);
    console.log("[Binary] Steps: 1. Split entry into binary chunks. 2. Parse each chunk as base-2 and convert to characters.");
  },
};
