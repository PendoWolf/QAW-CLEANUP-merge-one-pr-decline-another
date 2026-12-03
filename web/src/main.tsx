import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AuthProvider } from "./auth/AuthContext";
import { buildId } from "./pendo-build.js";
import "./styles.css";

// Starts Novus (Pendo) once, before the app renders, with an anonymous visitor.
// The signed-in user is identified in AuthProvider. buildId ties events to this build.
pendo.initialize({
  buildId,
  visitor: {
    id: "",
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
