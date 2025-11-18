export default {
  command: "binary hex-to-text",
  description: "Decode hexadecimal string into readable text",
  async action(args) {
    console.log("[Binary] Running hex-to-text with args:", args);
    const hex = args.join("").replace(/[^0-9a-f]/gi, "");
    if (!hex) {
      console.log("Provide hex input to decode.");
      return;
    }
    const pairs = hex.match(/.{1,2}/g) || [];
    const text = pairs
      .map((pair) => String.fromCharCode(parseInt(pair, 16)))
      .join("");
    console.log(`[Binary] Result: ${text}`);
  }
};
