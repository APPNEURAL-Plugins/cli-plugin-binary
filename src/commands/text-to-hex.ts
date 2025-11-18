export default {
  command: "binary text-to-hex",
  description: "Encode text into hexadecimal representation",
  async action(args) {
    console.log("[Binary] Running text-to-hex with args:", args);
    const text = args.join(" ");
    if (!text) {
      console.log("Need text to encode.");
      return;
    }
    const hex = Array.from(text)
      .map((char) => char.charCodeAt(0).toString(16).padStart(2, "0"))
      .join("");
    console.log(`[Binary] Result: ${hex}`);
  }
};
