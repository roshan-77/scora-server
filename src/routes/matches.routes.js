import { matchesController } from "../controller/matches.controller.js";
////A simple object mapping route to handler function
// export const matchesRoutes = {
//   "GET /matches": (req, res) => {
//     res.end("Returning all matches");
//   },
//   "POST /matches": (req, res) => {
//     res.end("Creating a match");
//   },
// };

export const matchesRoutes = [
  {
    method: "GET",
    pathPattern: "/matches",
    handler: matchesController.getAllMatches,
  },
  {
    method: "POST",
    pathPattern: "/matches",
    handler: matchesController.setAllMatches,
  },
  {
    method: "GET",
    pathPattern: "/matches/id",
    handler: matchesController.getSingleMatch,
  },
  {
    method: "POST",
    pathPattern: "/matches/id/score",
    handler: matchesController.setSingleMatch,
  },
];
