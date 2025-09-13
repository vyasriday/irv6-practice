import fastify from "fastify";
import fastifyStatic from "@fastify/static";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path, { dirname } from "node:path";
//  renderToString when we intent on hydrating
import { renderToString } from "react-dom/server";
import { createElement, createElement as h } from "react";
import App from "./App.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// get the shell
const shell = readFileSync(path.join(__dirname, "dist", "index.html"), "utf-8");
// build react app on server
const reactApp = renderToString(h(App));
// put the react app into the root div
const html = shell.replace("<!--ROOT-->", reactApp);

const app = fastify();
app.register(fastifyStatic, {
  root: path.join(__dirname, "dist"),
  prefix: "/",
});

app.get("/", (req, reply) => {
  // return the non interactive react application to the client where hydration will happen
  reply.raw.write(html);
  reply.raw.end();
});

app.listen({
  port: 3000,
});
