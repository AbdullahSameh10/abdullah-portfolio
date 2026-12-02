import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "@/index.css";
import { i18nReady } from "@I18n/config";
import { ThemeProvider } from "@Context/index";

i18nReady.then(() => {
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </React.StrictMode>,
  );
});
