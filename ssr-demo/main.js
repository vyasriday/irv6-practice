import { hydrateRoot, createRoot } from "react-dom/client";
import { createElement as h } from "react";
import App from "./App.js";

// this is doing server side
hydrateRoot(document.getElementById("root"), h(App));
//  this is doing client side
// createRoot(document.getElementById("root")).render(h(App));
