import { Command } from "commander";

export function registerCommands(cli: Command, options: { prefix: string; plugin: string }) {

  cli
    .command(`anx tools ${options.prefix} text-to-binary <text>`)
    .description("Convert regular text into binary.")
    .action((...args: unknown[]) => {
      console.log("Would run Text to binary with args:", args);
    });

  cli
    .command(`anx tools ${options.prefix} binary-to-text <bits>`)
    .description("Convert binary sequences to text.")
    .action((...args: unknown[]) => {
      console.log("Would run Binary to text with args:", args);
    });

  cli
    .command(`anx tools ${options.prefix} hex-to-decimal <hex>`)
    .description("Convert hexadecimal into decimal numbers.")
    .action((...args: unknown[]) => {
      console.log("Would run Hex to decimal with args:", args);
    });

}
