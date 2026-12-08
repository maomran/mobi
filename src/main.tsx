import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { watchForUpdates } from "./utils/update";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

// Tells the loader in index.html that the app started.
(window as unknown as { __mobiReady: boolean }).__mobiReady = true;
sessionStorage.removeItem("mobi:boot");
watchForUpdates();
