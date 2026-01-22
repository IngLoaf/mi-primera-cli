// vamos a hacer un intento de cli
import { parseArgs } from "jsr:@std/cli/parse-args";

console.log(Deno.args);

const args = parseArgs(Deno.args);

console.log(args);
