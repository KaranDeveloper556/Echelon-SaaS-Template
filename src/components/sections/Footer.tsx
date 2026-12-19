import Button from "../atom/Button";
import { Nav_Button } from "..";

const Footer = () => {
  return (
    <footer className="footer p-1 overflow-hidden">
      <div className="footer-inner-wapper relative mx-auto p-2 max-w-[96rem] bg-black text-white rounded-[.8rem]">
        {/* Footer - Search Block */}
        <div className="footer-search-links-box px-4 sm:px-6 py-6 sm:py-8 flex flex-col lg:flex-row justify-between gap-8 lg:gap-[2rem] overflow-hidden">
          {/* Search Text Box */}
          <div className="search-text-box w-full lg:flex-2">
            <p className="sub-heading text-[1.8rem] sm:text-[2.5rem] text-secondary-400 font-heading font-bold leading-tight">
              Stay updated with Rise news
            </p>
            <p className="sub-heading my-[.5rem] text-sm max-w-full sm:max-w-[25rem] font-bold text-gray-300">
              Simplify your team's workflow with Echelon — manage chats, tasks,
              and projects in one platform. Get started free today!
            </p>

            <div className="serach-box relative flex items-center flex-col sm:flex-row gap-[.5rem] mt-2">
              <input
                type="email"
                name=""
                id="footer-search-bar"
                placeholder="Your Email Address"
                className="my-[.5rem] px-[2rem] py-[1rem] w-full sm:w-[30rem] rounded-full bg-white outline-none text-black text-2xl font-bold"
              />
              <Button
                value="Connect"
                classes="text-black rounded-full w-full sm:w-auto"
              />
            </div>
          </div>

          {/* Navigation Links */}
          <div className="links w-full lg:flex-1 text-[1.2rem] font-semibold flex flex-row flex-wrap sm:flex-nowrap items-start gap-8 sm:gap-[3rem] lg:gap-[6rem]">
            <ul className="link-box-1 capitalize flex justify-center flex-col">
              {[
                { slug: "/about", value: "About" },
                { slug: "/services", value: "Services" },
                { slug: "/work", value: "Work" },
                { slug: "/services", value: "Services" },
                { slug: "/team", value: "Team" },
              ].map((element, index) => (
                <Nav_Button
                  to={element.slug}
                  value={element.value}
                  key={index}
                  variant="dark"
                />
              ))}
            </ul>

            <ul className="link-box-2 capitalize flex justify-center flex-col">
              {[
                { slug: "/services", value: "Services" },
                { slug: "/work", value: "Work" },
                { slug: "/team", value: "Team" },
              ].map((element, index) => (
                <Nav_Button
                  to={element.slug}
                  value={element.value}
                  key={index}
                  variant="dark"
                />
              ))}
            </ul>

            <ul className="link-box-3 capitalize flex justify-center flex-col">
              {[
                { slug: "/about", value: "About" },
                { slug: "/services", value: "Services" },
                { slug: "/policies", value: "Policies" },
                { slug: "/team", value: "Team" },
              ].map((element, index) => (
                <Nav_Button
                  to={element.slug}
                  value={element.value}
                  key={index}
                  variant="dark"
                />
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Company Name */}
        <div className="footer-company-name relative">
          <p className="relative pt-[3rem] sm:pt-[5rem] pb-[2rem] uppercase font-heading 2xl:text-[21.6rem] text-[22.15vw] leading-[.7] text-bg-color font-extrabold select-none z-10">
            Echelon
          </p>
          <div className="Shiny-effect-dark" />
        </div>

        {/* Footer Copyright Claims */}
        <div className="footer-copyright relative z-10 my-[.3rem] mx-[.8rem] flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-0 text-[.55rem] sm:text-[.6rem] lg:text-[.7rem] tracking-tight text-gray-400 pb-2">
          <div className="rights-policy flex flex-wrap justify-center sm:justify-start items-center gap-1.5 sm:gap-2 text-center sm:text-left">
            <p>&copy; 2025 Rise at Seven Ltd. All rights reserved</p>
            <span className="hidden sm:inline bg-secondary-400 w-1.5 h-1.5 rounded-full"></span>
            <p>Company Number 11955187</p>
            <span className="hidden sm:inline bg-secondary-400 w-1.5 h-1.5 rounded-full"></span>
            <p>VAT Registered GB 322402945</p>
            <span className="hidden sm:inline bg-secondary-400 w-1.5 h-1.5 rounded-full"></span>
            <a href="#" className="underline text-blue-200 cursor-pointer z-9">
              Privacy Policy
            </a>
            <span className="hidden sm:inline bg-secondary-400 w-1.5 h-1.5 rounded-full"></span>
            <a href="#" className="underline text-blue-200 cursor-pointer">
              Terms & conditions
            </a>
          </div>
          <a
            href="https://www.linkedin.com/in/karan-bohra-34a0152a8/"
            className="credit cursor-pointer mt-1 sm:mt-0 whitespace-nowrap"
          >
            ❤️Website Made by KaranDeveloper556
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
