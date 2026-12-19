import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./app/App";
import { BrowserRouter } from "react-router-dom";
import ReactLenis from "lenis/react";

// Smooth scrolling is turned off for people who ask their system for reduced motion.
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ReactLenis
        root
        options={{
          lerp: 0.1,
          duration: 1.2,
          orientation: "vertical",
          gestureOrientation: "vertical",
          smoothWheel: !prefersReducedMotion,
          wheelMultiplier: 1,
          touchMultiplier: 2,
        }}
      >
        <App />
      </ReactLenis>
    </BrowserRouter>
  </StrictMode>,
);
