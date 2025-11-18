export default {
  command: "binary text-to-binary",
  description: "Convert text into binary representation",
  async action(args: any[]): Promise<void> {
    console.log("[Binary] Running text-to-binary", args);
    const text = args.join(" ").trim();
    if (!text) {
      console.log("[Binary] Please supply text to encode.");
      return;
    }
    const binary = Array.from(text)
      .map((char: string) => char.charCodeAt(0).toString(2).padStart(8, "0"))
      .join(" ");
    console.log(`[Binary] Input: ${text}`);
    console.log(`[Binary] Output: ${binary}`);
    console.log("[Binary] Steps: 1. Map each character to its char code. 2. Convert codes to 8-bit binary strings and join.");
  },
};
