import { Command } from "commander";
import { registerCommands } from "./commands/index.js";

const plugin = {
  name: "binary",
  version: "0.1.0",
  install(cli: Command) {
    let toolsCmd = cli.commands.find((cmd: Command) => cmd.name() === "tools");
    if (!toolsCmd) {
      toolsCmd = cli.command("tools");
    }
    let binaryCmd = toolsCmd.commands.find((cmd: Command) => cmd.name() === "binary");
    if (!binaryCmd) {
      binaryCmd = toolsCmd.command("binary");
    }
    registerCommands(binaryCmd, { prefix: "", plugin: "binary" });
  },
};

export default plugin;
import { Command } from "commander";
import { registerCommands } from "./commands/index.js";

export default {
  name: "binary",
  version: "0.1.0",
  install(cli: Command) {
    registerCommands(cli, { prefix: "binary", plugin: "binary" });
  },
};
