import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";

const movedSections = new Map([
  ["#research", "./research/"],
  ["#projects", "./research/#projects"],
  ["#publications", "./publications/"],
]);

function redirectMovedSection() {
  const destination = movedSections.get(window.location.hash);
  if (!destination) return false;

  window.location.replace(destination);
  return true;
}

if (!redirectMovedSection()) {
  window.addEventListener("hashchange", redirectMovedSection);

  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
}
