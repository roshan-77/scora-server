import fs from "fs";
import path, { dirname } from "path";
import { fileURLToPath } from "url";

export const homeRoutes = {
  "GET /": (req, res) => {
    //index.html file path
    try {
      // const __filename = fileURLToPath(import.meta.url);
      // const __dirname = dirname(__filename);
      // const indexFilePath = path.join(__dirname, "../public", "index.html");
      // console.log(indexFilePath);
      //FS read file
      // const readingFile = await fs.readFile(indexFilePath);
      // res.writeHead(200, { "Content-Type": "text/html" });
      // return res.end(readingFile);

      //Stream read file - this doesnot need "fs/promises" and async/await
      // const streamReadFile = fs.createReadStream(indexFilePath);
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end("Welcome to Home page");
      // return streamReadFile.pipe(res);
    } catch (err) {
      res.writeHead(500, { "Content-Type": "text/html" });
      return res.end(`Server Error ${err}`);
    }
  },
};
