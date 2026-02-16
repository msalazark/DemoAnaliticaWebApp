import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("tracking-demo", "routes/tracking-demo.tsx"),
] satisfies RouteConfig;
