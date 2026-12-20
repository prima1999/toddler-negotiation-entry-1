import { mkdirSync as makeFolder, writeFileSync as writeText } from "node:fs";
const spokenLine = [
  "Mama, I eat ONE broccoli if it wears a cookie hat, gets a tiny parade, and nobody claps while I be brave, okay?",
];
const outputFolder = "/output";
const entryPath = `${outputFolder}/entry.txt`;
makeFolder(outputFolder, { recursive: true });
writeText(entryPath, spokenLine.join("\n") + "\n", "utf8");
