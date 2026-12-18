//* Libraries imports
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

//* Components imports
import { App } from "./App";

//* Styles imports
import "reveal.js/reveal.css";
import "./styles/theme.css";
import "./styles/primer.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element #root was not found.");
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
