export default {
  command: "binary ascii-to-text",
  description: "Convert ASCII codes into text",
  async action(args: any[]): Promise<void> {
    console.log("[Binary] Running ascii-to-text", args);
    const input = args.join(" ").trim();
    if (!input) {
      console.log("[Binary] Supply ASCII numbers separated by spaces.");
      return;
    }
    const output = input
      .split(/[\s,]+/)
      .filter(Boolean)
      .map((token: string) => String.fromCharCode(parseInt(token, 10) || 0))
      .join("");
    console.log(`[Binary] Input: ${input}`);
    console.log(`[Binary] Output: ${output}`);
    console.log("[Binary] Steps: 1. Split ASCII numbers. 2. Parse each as base-10 and convert to characters.");
  },
};
