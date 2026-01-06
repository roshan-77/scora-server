import fs from "fs";
import path, { dirname } from "path";
import { fileURLToPath } from "url";

export const serveHtml = (fileName) => {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = dirname(__filename);

  const pathToFile = path.join(__dirname, "../public", fileName);
  return pathToFile;
};
