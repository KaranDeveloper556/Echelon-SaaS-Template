import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { Home } from "./../_root";
import PublicPagesLayout from "./layouts/PublicPagesLayout";

// The home page loads right away; other pages load when they are first opened.
const About = lazy(() => import("../_root/pages/About"));
const Features = lazy(() => import("../_root/pages/Features"));
const Pricing = lazy(() => import("../_root/pages/PricingPage"));
const Contact = lazy(() => import("../_root/pages/Contact"));
const Privacy = lazy(() => import("../_root/pages/Privacy"));
const Terms = lazy(() => import("../_root/pages/Terms"));
const NotFound = lazy(() => import("../_root/pages/NotFound"));

const PageFallback = () => <div className="min-h-[60vh]" aria-busy="true" />;

const App = () => {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route element={<PublicPagesLayout />}>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Features />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
};

export default App;
