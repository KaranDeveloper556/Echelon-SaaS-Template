import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BiMenu, BiX } from "react-icons/bi";
import { CtaButton, NavButton } from "..";
import CustomNavLinkButton from "../atom/CustomNavLinkButton";
import { siteContent } from "../../content/siteContent";

const { brand, navbar, settings } = siteContent;

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHide, setIsHide] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  /* ------------------ SCROLL HANDLER ------------------ */
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 50);
      if (isMenuOpen) return;
      if (currentScrollY > lastScrollY && currentScrollY > 200) {
        setIsHide(true);
      } else {
        setIsHide(false);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, isMenuOpen]);

  /* --------- RESYNC SCROLL STATE WHEN MENU CLOSES -------- */
  useEffect(() => {
    if (!isMenuOpen) {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 50);
    }
  }, [isMenuOpen]);

  /* ------------ LOCK BODY SCROLL + CLOSE ON ESCAPE ------------ */
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    if (!isMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <nav
      aria-label="Main"
      className="fixed top-0 left-0 px-2 sm:px-4 lg:px-6 py-1 w-dvw z-50"
    >
      <div
        className={`mx-auto mt-1 transition-all duration-300
          w-full
          px-4 sm:px-6 lg:px-8
          rounded-lg sm:rounded-2xl
          ${
            isScrolled || isMenuOpen
              ? "lg:max-w-6xl bg-black/10 backdrop-blur-2xl shadow-lg"
              : "lg:max-w-[100rem] bg-primary-dark/15"
          }
          ${isHide && !isMenuOpen ? "-translate-y-[105%]" : "translate-y-0"}
        `}
      >
        <div className="flex relative items-center justify-between py-3 sm:py-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 z-[999]"
            onClick={() => setIsMenuOpen(false)}
          >
            <img
              src={brand.logo}
              alt={brand.logoAlt}
              className="h-8 sm:h-10 md:h-12 w-auto"
              width={56}
              height={48}
            />
            <span className="hidden sm:inline text-2xl lg:text-3xl font-extrabold uppercase">
              {brand.name}
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center">
            <ul className="flex gap-5 text-lg font-semibold">
              {navbar.links.map((link) => (
                <li key={link.url}>
                  <NavButton to={link.url} value={link.label} />
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile Toggle */}
          <div className="flex justify-center items-center gap-2 md:gap-5">
            <button
              type="button"
              className="lg:hidden rounded-md z-[99] cursor-pointer"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={
                isMenuOpen ? navbar.closeMenuLabel : navbar.openMenuLabel
              }
            >
              {isMenuOpen ? (
                <BiX size={40} aria-hidden="true" />
              ) : (
                <BiMenu size={40} aria-hidden="true" />
              )}
            </button>
            <CtaButton
              value={navbar.ctaLabel}
              to={settings.contactUrl}
              onClick={() => setIsMenuOpen(false)}
              classes="!text-sm sm:!text-xl z-[998]"
            />
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div
            id="mobile-menu"
            className="absolute -top-2 -left-4 w-dvw lg:hidden pb-8 pt-30 bg-white backdrop-blur-2xl shadow-xl rounded-b-4xl z-[2]"
          >
            <ul className="relative px-15 flex flex-col font-bold">
              {navbar.links.map((link) => (
                <li key={link.url}>
                  <CustomNavLinkButton
                    to={link.url}
                    onLinkClick={() => setIsMenuOpen(false)}
                    className="inline-flex py-2 text-2xl sm:text-3xl md:text-6xl"
                    value={link.label}
                  />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
