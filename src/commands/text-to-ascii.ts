export default {
  command: "binary text-to-ascii",
  description: "Convert text into ASCII decimal codes",
  async action(args) {
    console.log("[Binary] Running text-to-ascii with args:", args);
    const text = args.join(" ");
    if (!text) {
      console.log("Provide text to map to ASCII.");
      return;
    }
    const codes = Array.from(text)
      .map((char) => char.charCodeAt(0))
      .join(" ");
    console.log(`[Binary] Result: ${codes}`);
  }
};
