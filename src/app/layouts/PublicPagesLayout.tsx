import { Outlet } from "react-router-dom";
import { Footer, Navbar } from "../../components";
import ScrollToTop from "./ScrollToTop";

const PublicPagesLayout = () => {
  return (
    <>
      <ScrollToTop />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[1000] focus:rounded-lg focus:bg-black focus:px-4 focus:py-2 focus:text-secondary-400"
      >
        Skip to content
      </a>
      <Navbar />

      <main id="main-content" tabIndex={-1} className="pt-23 outline-none">
        <Outlet />
      </main>

      <Footer />
    </>
  );
};

export default PublicPagesLayout;
