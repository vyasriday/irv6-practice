import { createElement } from "react";

function Header() {
  return createElement(
    "header",
    null,
    createElement(
      "nav",
      null,
      createElement("ul", null, [
        createElement("li", null, "Home"),
        createElement("li", null, "Pricing"),
        createElement("li", null, "Contact"),
      ])
    )
  );
}

export default Header;
