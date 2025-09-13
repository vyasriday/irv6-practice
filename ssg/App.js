import { createElement } from "react";
import Header from "./components/Header.js";
import Hero from "../ssr-demo/components/Hero.js";

function App() {
  return createElement(
    "div",
    { className: "page-layout" },
    createElement(Header, null, null),
    createElement(Hero, null),
    [
      createElement("h1", null, "Hello Frontend Masters"),
      createElement("p", null, "This is SSG"),
      createElement("span", { children: "copyright:2025" }),
      createElement("button", { onClick: (e) => console.log(e) }, "Button"),
    ]
  );
}

export default App;
