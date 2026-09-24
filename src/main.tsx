import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { AppErrorBoundary } from "./components/shared/AppErrorBoundary";
import { RuntimeErrorMonitor } from "./components/shared/RuntimeErrorMonitor";
import { isMacOs } from "./lib/runtime";
import "@vscode/codicons/dist/codicon.css";
import "./styles/globals.css";
import "./styles/diff.css";
import "./styles/graph.css";

// Lets CSS adapt to the natively decorated, round-cornered macOS window.
if (isMacOs()) {
  document.documentElement.dataset.platform = "macos";
}

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <App />
      <RuntimeErrorMonitor />
    </AppErrorBoundary>
  </React.StrictMode>
);
