export default {
  command: "binary text-to-hex",
  description: "Convert text into hexadecimal",
  async action(args: any[]): Promise<void> {
    console.log("[Binary] Running text-to-hex", args);
    const text = args.join(" ").trim();
    if (!text) {
      console.log("[Binary] Please provide text to convert.");
      return;
    }
    const hex = Array.from(text)
      .map((char: string) => char.charCodeAt(0).toString(16).padStart(2, "0"))
      .join(" ");
    console.log(`[Binary] Input: ${text}`);
    console.log(`[Binary] Output: ${hex}`);
    console.log("[Binary] Steps: 1. Get char codes for each symbol. 2. Convert codes to hexadecimal and format with spaces.");
  },
};
