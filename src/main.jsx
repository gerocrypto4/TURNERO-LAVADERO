import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { TurnosProvider } from "./context/TurnosContext.jsx";
import "./App.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <TurnosProvider>
      <App />
    </TurnosProvider>
  </React.StrictMode>
);