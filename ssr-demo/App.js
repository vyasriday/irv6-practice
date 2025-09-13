import { createElement, useState } from "react";
import Header from "./components/Header.js";
import Hero from "./components/Hero.js";

function App() {
  const [state, setState] = useState(0);
  return createElement(
    "div",
    { className: "page-layout" },
    createElement(Header, null, null),
    createElement(Hero, null),
    [
      createElement("h1", null, "Hello Frontend Masters"),
      createElement("p", null, "This is SSR"),
      createElement("span", { children: "copyright:2025" }),
      createElement(
        "button",
        { onClick: () => setState(state + 1) },
        `Counter is ${state}`
      ),
    ]
  );
}

export default App;
