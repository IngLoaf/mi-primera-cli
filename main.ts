// vamos a hacer un intento de cli
import { parseArgs } from "jsr:@std/cli/parse-args";

//console.log(Deno.args);

const args = parseArgs(Deno.args, {
  boolean: ["help"],
  alias: {
    "help": "h",
  },
});

if (args.help) console.log("Ese es mi primera cli, todavia no hay ayuda");
