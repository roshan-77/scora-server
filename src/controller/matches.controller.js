import { serveHtml } from "../helper/serveHtml.js";
import { matches } from "../services/matches.service.js";
import fs from "fs";
// const matches = ["Nepal vs India", "Nepal vs England", "England vs Australia"];

export const matchesController = {
  getAllMatches: async (req, res, sport) => {
    let matchToDisplay = matches.filter(
      (m) => m !== null && m.category === sport
    );
    //Condition to display all matches or selective matches
    sport === "all" ? (matchToDisplay = matches) : matchToDisplay;
    //Matches form the text file
    // const matchesFromTxtFile = await fs.readFile("matches.txt", "utf8");
    if (matchToDisplay.length !== 0) {
      // const staticHtmlPath = serveHtml("matches.html");
      // const readStream = fs.createReadStream(staticHtmlPath);
      res.writeHead(200, {
        "Content-Type": "application/json",
      });
      // readStream.pipe(res);
      res.end(JSON.stringify(matchToDisplay, null, 2));
      // console.log(matchesFromTxtFile);
      // res.end(matchesFromTxtFile, null, 2);
    } else {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify("No matches found", null, 2));
    }
  },

  setAllMatches: (req, res, sport) => {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      const finalData = JSON.parse(body);

      matches.push(finalData);
      // fs.appendFile("matches.txt", JSON.stringify(finalData, null, 2), () =>
      //   console.log("File appended")
      // );
      // console.log(matches);
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(matches, null, 2));
    });
  },

  getSingleMatch: (req, res, sport, id) => {
    const matchToDisplay = matches.filter(
      (match) => match !== null && match.id === id && match.category === sport
    );
    if (matchToDisplay.length !== 0) {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(matchToDisplay, null, 2));
    } else {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify("No matches found"));
    }
  },

  setSingleMatch: (req, res, sport, id) => {
    const scoreMatch = matches.filter(
      (m) => m !== null && m.id === id && m.category === sport
    );

    const index = matches.indexOf(scoreMatch[0]);

    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      const score = JSON.parse(body);
      matches[index] = { ...matches[index], ...score };
      console.log(matches);
    });
  },
};
