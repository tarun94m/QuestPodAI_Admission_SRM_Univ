import React from "react";
import { createRoot } from "react-dom/client";
import AdmissionModule from "./AdmissionModule.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AdmissionModule />
  </React.StrictMode>
);
