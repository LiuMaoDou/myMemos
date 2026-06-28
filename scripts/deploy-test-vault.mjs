import fs from "node:fs";
import path from "node:path";

const projectRoot = process.cwd();
const pluginId = "mymemos";
const testVaultDir = path.join(projectRoot, ".test-vault");
const pluginDir = path.join(testVaultDir, ".obsidian", "plugins", pluginId);
const filesToCopy = ["main.js", "manifest.json", "styles.css"];

fs.mkdirSync(pluginDir, { recursive: true });

for (const file of filesToCopy) {
  const source = path.join(projectRoot, file);
  const target = path.join(pluginDir, file);

  if (!fs.existsSync(source)) {
    throw new Error(`Missing build artifact: ${source}`);
  }

  fs.copyFileSync(source, target);
  console.log(`Copied ${file} -> ${target}`);
}

console.log(`myMemos deployed to: ${pluginDir}`);
