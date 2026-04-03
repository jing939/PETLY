import React from 'react';
import ReactDOM from 'react-dom/client';
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { PetsProvider } from "./context/PetsContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <PetsProvider>
      <App />
    </PetsProvider>
  </React.StrictMode>
);

reportWebVitals();
