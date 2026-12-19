import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./app/App";
import { BrowserRouter } from "react-router-dom";
import ReactLenis from "lenis/react";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ReactLenis root
        options={{
          lerp: 0.1,
          duration: 1.2,
          orientation: "vertical",
          gestureOrientation:"vertical",
          smoothWheel: true,
          wheelMultiplier:1,
          touchMultiplier:2
        }}
      >
        <App />
      </ReactLenis>
    </BrowserRouter>
  </StrictMode>,
);
