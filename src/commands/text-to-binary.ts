export default {
  command: "binary text-to-binary",
  description: "Convert text into a space-separated binary string",
  async action(args) {
    console.log("[Binary] Running text-to-binary with args:", args);
    const text = args.join(" ");
    if (!text) {
      console.log("Please provide text to convert.");
      return;
    }
    const binary = Array.from(text)
      .map((char) => char.charCodeAt(0).toString(2).padStart(8, "0"))
      .join(" ");
    console.log(`[Binary] Result: ${binary}`);
  }
};
