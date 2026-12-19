import { Outlet } from "react-router-dom";
import { Footer, Navbar } from "../../components";

const PublicPagesLayout = () => {
  return (
    <>
      <Navbar />

      <div className="pt-23">
        <Outlet />
      </div>
      
      <Footer />
    </>
  );
};

export default PublicPagesLayout;
