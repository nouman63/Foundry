import { copyFileSync, existsSync, mkdirSync, rmSync } from "node:fs";
mkdirSync("public", { recursive: true });
if (existsSync("amplify_outputs.json"))
  copyFileSync("amplify_outputs.json", "public/amplify_outputs.json");
else rmSync("public/amplify_outputs.json", { force: true });
