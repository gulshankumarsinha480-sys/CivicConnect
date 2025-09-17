import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import 'leaflet/dist/leaflet.css';
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ReportProvider } from "./context/ReportContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <ReportProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ReportProvider>
    </AuthProvider>
  </React.StrictMode>
);
