import http from "http";
import { router } from "./routes/index.js";
const PORT = 9000;

const server = http.createServer((req, res) => {
  //   res.writeHead(200, { "Content-Type": "application/json" });
  //   res.end(JSON.stringify({ text: "Welcome to Scora App" }, null, 2));

  if (req.url.startsWith("/.well-known")) {
    res.writeHead(204);
    return res.end();
  }
  router(req, res);
});

server.listen(PORT, () => {
  console.log(`Server is listening at port ${PORT}`);
});

//Req from user
//Runs, Wicket, Wide, No ball -> freehit, players, score
