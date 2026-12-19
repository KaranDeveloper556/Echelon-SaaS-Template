import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import Button from "../atom/Button";
import { NavButton } from "..";
import { siteContent } from "../../content/siteContent";
import { fill } from "../../utils/content";

const { brand, footer, settings } = siteContent;
const { newsletter } = footer;

type Status = "idle" | "sending" | "success" | "error";

const Footer = () => {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubscribe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = new FormData(form).get("email");

    setStatus("sending");
    try {
      const endpoint = settings.newsletterEndpoint.trim();
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ email }),
        });
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      }
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  const statusMessage =
    status === "success"
      ? newsletter.successMessage
      : status === "error"
        ? newsletter.errorMessage
        : "";

  return (
    <footer className="footer p-1 overflow-hidden">
      <div className="footer-inner-wapper relative mx-auto p-2 max-w-[96rem] bg-black text-white rounded-[.8rem]">
        {/* Footer - Newsletter Block */}
        <div className="footer-search-links-box px-4 sm:px-6 py-6 sm:py-8 flex flex-col lg:flex-row justify-between gap-8 lg:gap-[2rem] overflow-hidden">
          {/* Newsletter */}
          <div className="search-text-box w-full lg:flex-2">
            <h2 className="sub-heading text-[1.8rem] sm:text-[2.5rem] text-secondary-400 font-heading font-bold leading-tight">
              {newsletter.heading}
            </h2>
            <p className="sub-heading my-[.5rem] text-sm max-w-full sm:max-w-[25rem] font-bold text-gray-300">
              {newsletter.text}
            </p>

            <form
              onSubmit={handleSubscribe}
              className="serach-box relative flex items-center flex-col sm:flex-row gap-[.5rem] mt-2"
            >
              <label htmlFor="footer-newsletter-email" className="sr-only">
                {newsletter.inputLabel}
              </label>
              <input
                type="email"
                name="email"
                id="footer-newsletter-email"
                required
                autoComplete="email"
                placeholder={newsletter.placeholder}
                onChange={() => status !== "idle" && setStatus("idle")}
                className="my-[.5rem] px-[2rem] py-[1rem] w-full sm:w-[30rem] rounded-full bg-white outline-none text-black text-2xl font-bold focus-visible:ring-4 focus-visible:ring-secondary-400"
              />
              <Button
                type="submit"
                value={newsletter.buttonLabel}
                disabled={status === "sending"}
                classes="text-black rounded-full w-full sm:w-auto"
              />
            </form>
            <p
              role="status"
              className={`min-h-5 text-sm font-semibold ${
                status === "error" ? "text-red-300" : "text-secondary-400"
              }`}
            >
              {statusMessage}
            </p>
          </div>

          {/* Navigation Links */}
          <nav
            aria-label="Footer"
            className="links w-full lg:w-auto lg:flex-1 text-[1.2rem] font-semibold flex flex-row flex-wrap items-start lg:justify-end gap-x-10 gap-y-6 sm:gap-x-12 xl:gap-x-16"
          >
            {footer.linkGroups.map((group) => (
              <div key={group.heading} className="flex flex-col gap-2">
                <p className="text-sm uppercase tracking-wider text-secondary-400 font-heading font-bold">
                  {group.heading}
                </p>
                <ul className="flex flex-col gap-1">
                  {group.links.map((link) => (
                    <li key={link.url}>
                      <NavButton
                        to={link.url}
                        value={link.label}
                        variant="dark"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Footer Company Name */}
        <div className="footer-company-name relative" aria-hidden="true">
          <p className="relative pt-[3rem] sm:pt-[5rem] pb-[2rem] uppercase font-heading 2xl:text-[21.6rem] text-[22.15vw] leading-[.7] text-bg-color font-extrabold select-none z-10">
            {brand.name}
          </p>
          <div className="Shiny-effect-dark" />
        </div>

        {/* Footer Copyright */}
        <div className="footer-copyright relative z-10 my-[.3rem] mx-[.8rem] flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-4 text-xs tracking-tight text-gray-400 pb-2">
          <div className="rights-policy flex flex-wrap justify-center sm:justify-start items-center gap-1.5 sm:gap-2 text-center sm:text-left">
            <p>{fill(footer.copyright, { year: new Date().getFullYear() })}</p>
            {footer.legalLinks.map((link) => (
              <span
                key={link.url}
                className="flex items-center gap-1.5 sm:gap-2"
              >
                <span
                  className="hidden sm:inline bg-secondary-400 w-1.5 h-1.5 rounded-full"
                  aria-hidden="true"
                />
                <Link to={link.url} className="underline text-blue-200">
                  {link.label}
                </Link>
              </span>
            ))}
          </div>
          {footer.credit && (
            <a
              href={footer.credit.url}
              target="_blank"
              rel="noopener noreferrer"
              className="credit cursor-pointer mt-1 sm:mt-0 whitespace-nowrap"
            >
              {footer.credit.label}
            </a>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
