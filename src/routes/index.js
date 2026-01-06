//importing from matches routes
import { matchesRoutes } from "./matches.routes.js";
import { homeRoutes } from "./home.routes.js";
import { cricketRoutes } from "./cricket.routes.js";

//combine all routes module
const staticRouteMap = {
  ...homeRoutes,
  ...cricketRoutes,
};

const dynamicRouteMap = [...matchesRoutes];

//Main router function
export function router(req, res) {
  //   const routeKey = `${req.method} ${req.url}`;
  //   const handler = routeMap[routeKey];
  const { method, url } = req;

  //Static route
  const staticRouteKey = method + " " + url;
  const handler = staticRouteMap[staticRouteKey];

  //Dynamic route
  const parts = url.split("/").filter(Boolean);
  const sport = parts[0];
  const pathPattern = "/" + parts[1];
  const pathPatternWithId = "/" + parts[1] + "/";
  const id = parseInt(parts[2]);

  let route = "";
  if (handler) {
    handler(req, res);
  } else if (id) {
    route = dynamicRouteMap.find(
      (r) => r.method === method && r.pathPattern.startsWith(pathPatternWithId)
    );
    if (route) {
      route.handler(req, res, sport, id);
    } else {
      res.statusCode = 404;
      res.end("Route not found");
    }
  } else {
    route = dynamicRouteMap.find(
      (r) => r.method === method && r.pathPattern === pathPattern
    );
    if (route) {
      route.handler(req, res, sport);
    } else {
      res.statusCode = 404;
      res.end("Route not found");
    }
  }

  // if (route) {
  //   route.handler(req, res, sport);
  // } else {
  //   res.statusCode = 404;
  //   res.end("Route not found");
  // }
}
