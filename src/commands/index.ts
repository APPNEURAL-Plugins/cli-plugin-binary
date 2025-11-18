import chalk from "chalk";
import { Command } from "commander";

function parseBinary(bits: string): string {
  if (!/^[01]+$/.test(bits)) {
    throw new Error("Invalid binary: must contain only 0s and 1s.");
  }
  if (bits.length % 8 !== 0) {
    throw new Error("Invalid binary: length must be a multiple of 8.");
  }
  const chars: string[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    const byte = bits.slice(i, i + 8);
    const charCode = parseInt(byte, 2);
    if (charCode > 127) {
      throw new Error("Invalid binary: contains non-ASCII characters.");
    }
    chars.push(String.fromCharCode(charCode));
  }
  return chars.join("");
}

function parseHex(hex: string): number {
  const parsed = parseInt(hex, 16);
  if (isNaN(parsed)) {
    throw new Error(`Invalid hex: "${hex}" is not a valid hexadecimal number.`);
  }
  return parsed;
}

function handleError(error: unknown) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(chalk.red(`[convert] ${message}`));
  process.exitCode = 1;
}

function registerCommand(
  cli: Command,
  prefix: string,
  pattern: string,
  description: string,
  configure: (command: Command) => void,
) {
  const fullPattern = prefix ? `${prefix} ${pattern}` : pattern;
  if (!cli.commands.some(cmd => cmd.name() === fullPattern.split(' ')[0])) {
    const command = cli.command(fullPattern);
    command.description(description);
    configure(command);
  }
}

export function registerCommands(cli: Command, options: { prefix: string; plugin: string }) {
  registerCommand(
    cli,
    "",
    "text-to-binary <text>",
    "Convert regular text into binary.",
    (command) => {
      command.action((text: string) => {
        try {
          const binary = text
            .split("")
            .map(char => char.charCodeAt(0).toString(2).padStart(8, "0"))
            .join(" ");
          console.log(chalk.bold("Text to Binary"));
          console.log(`${chalk.gray("Text".padEnd(10))}: ${text}`);
          console.log(`${chalk.gray("Binary".padEnd(10))}: ${chalk.green(binary)}`);
        } catch (error) {
          handleError(error);
        }
      });
    },
  );

  registerCommand(
    cli,
    "",
    "binary-to-text <bits>",
    "Convert binary sequences to text.",
    (command) => {
      command.action((bits: string) => {
        try {
          const text = parseBinary(bits.replace(/\s/g, ""));
          console.log(chalk.bold("Binary to Text"));
          console.log(`${chalk.gray("Binary".padEnd(10))}: ${bits}`);
          console.log(`${chalk.gray("Text".padEnd(10))}: ${chalk.green(text)}`);
        } catch (error) {
          handleError(error);
        }
      });
    },
  );

  registerCommand(
    cli,
    "",
    "hex-to-decimal <hex>",
    "Convert hexadecimal into decimal numbers.",
    (command) => {
      command.action((hex: string) => {
        try {
          const decimal = parseHex(hex);
          console.log(chalk.bold("Hex to Decimal"));
          console.log(`${chalk.gray("Hex".padEnd(10))}: ${hex}`);
          console.log(`${chalk.gray("Decimal".padEnd(10))}: ${chalk.green(decimal.toString())}`);
        } catch (error) {
          handleError(error);
        }
      });
    },
  );
}
