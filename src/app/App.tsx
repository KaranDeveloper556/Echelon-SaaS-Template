import { Route, Routes } from "react-router-dom";
import { About, Contact, Features, Home , Pricing } from "./../_root";
import PublicPagesLayout from "./layouts/PublicPagesLayout";

const App = () => {
  return (
    <Routes>
      <Route element={<PublicPagesLayout />}>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
  );
};

export default App;
