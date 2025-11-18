export default {
  command: "binary text-to-ascii",
  description: "Convert text into ASCII code points",
  async action(args: any[]): Promise<void> {
    console.log("[Binary] Running text-to-ascii", args);
    const text = args.join(" ").trim();
    if (!text) {
      console.log("[Binary] Provide text to encode.");
      return;
    }
    const ascii = Array.from(text)
      .map((char: string) => char.charCodeAt(0))
      .join(" ");
    console.log(`[Binary] Input: ${text}`);
    console.log(`[Binary] Output: ${ascii}`);
    console.log("[Binary] Steps: 1. Extract char codes for every character. 2. Join the numbers with spaces.");
  },
};
