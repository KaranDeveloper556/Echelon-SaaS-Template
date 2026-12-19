import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";

import { Button, CtaButton } from "../index";
import DemoModal from "../molecules/DemoModal";
import { siteContent } from "../../content/siteContent";
import { renderEmphasis } from "../../utils/content";

gsap.registerPlugin(ScrollTrigger);

const { hero, settings } = siteContent;

const HeroSection = () => {
  const mobileImgRef = useRef<HTMLImageElement | null>(null);
  const desktopImgRef = useRef<HTMLImageElement | null>(null);
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const isMobile = window.innerWidth < 640;
    const target = isMobile ? mobileImgRef.current : desktopImgRef.current;

    if (!target) return;

    const ctx = gsap.context(() => {
      gsap.set(target, {
        transformPerspective: 1200,
        z: 150,
        y: -20,
        rotateX: 25,
        scale: 1.3,
      });

      gsap.to(target, {
        z: 0,
        y: 0,
        rotateX: 0,
        scale: 1,
        ease: "power1.out",
        scrollTrigger: {
          trigger: target,
          start: "top 85%",
          end: "center 30%",
          scrub: true,
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="relative w-full overflow-hidden">
      {/* ================= HERO TEXT AREA WITH LINES ================= */}
      <div className="relative w-full flex justify-center">
        <div className="hero-lines-wrapper relative w-full max-w-[100rem]">
          {/* Animated Lines */}
          <div
            className="hero-animated-lines pointer-events-none absolute inset-0"
            aria-hidden="true"
          >
            <svg
              className="absolute inset-0 w-full h-full"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              {[...Array(5)].map((_, i) => (
                <line
                  key={i}
                  x1="0"
                  y1={`${22 + i * 14}%`}
                  x2="100%"
                  y2={`${22 + i * 14}%`}
                  stroke="rgba(8,0,23,0.25)"
                  strokeWidth="1.2"
                  strokeDasharray="6 10"
                />
              ))}
            </svg>
          </div>

          {/* ================= HERO TEXT CONTENT ================= */}
          <div className="relative hero-text z-[2] py-[1rem] flex justify-center items-center flex-col">
            <Link
              to={hero.announcement.url}
              className="features-box flex justify-center items-center gap-2 my-2 py-1.5 sm:py-2 px-3 sm:px-4 max-sm:text-[.7rem] text-sm text-white rounded-full transition-all bg-gradient-to-tr from-secondary-700 via-black/90 to-secondary-700 backdrop-blur-3xl"
            >
              <span>{hero.announcement.text}</span>
              <FaArrowRight className="-rotate-45" aria-hidden="true" />
            </Link>

            {/* Trusted Users */}
            <div className="trusted-user-box px-3 sm:px-4 py-2 flex items-center gap-2 rounded-full bg-primary-300/20">
              <div className="flex items-center" aria-hidden="true">
                {hero.trustedBy.avatars.map((avatar, index) => (
                  <img
                    key={avatar}
                    src={avatar}
                    alt=""
                    width={32}
                    height={32}
                    className={`w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full object-cover border border-primary-dark ${
                      index !== 0 ? "-ml-2 sm:-ml-3 md:-ml-4" : ""
                    }`}
                  />
                ))}
              </div>
              <p className="text-xs sm:text-sm md:text-md font-semibold whitespace-nowrap">
                {hero.trustedBy.text}
              </p>
            </div>

            {/* Headings */}
            <div className="hero-headings relative flex justify-center items-center flex-col">
              <h1 className="hero-main-heading relative text-[11vw] sm:text-[8vw] xl:text-[6.5rem] tracking-tight leading-none font-heading font-extrabold text-center z-[2]">
                {hero.headingLines.map((line) => (
                  <span key={line} className="block text-bg-color-hero">
                    {line}{" "}
                  </span>
                ))}
              </h1>

              <div className="Shiny-effect-light" aria-hidden="true" />

              <p className="hero-sub-heading my-1 px-2 text-center text-sm sm:text-md md:text-lg text-gray-600 max-w-[30rem] md:max-w-[40rem] z-[2]">
                {renderEmphasis(hero.description, "text-primary-700")}
              </p>
            </div>

            <div className="hero-btns my-2 flex items-center gap-2">
              <CtaButton
                value={hero.primaryButtonLabel}
                to={settings.getStartedUrl}
              />
              <Button
                value={hero.secondaryButtonLabel}
                onClick={() => setIsDemoOpen(true)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* ================= DASHBOARD (NO LINES) ================= */}
      <div className="relative w-full px-3 sm:px-6 md:px-10 mt-6 perspective-[1200px]">
        <img
          ref={mobileImgRef}
          src={hero.mobileImage}
          alt={hero.imageAlt}
          width={372}
          height={810}
          fetchPriority="high"
          className="block sm:hidden w-full h-auto max-w-[420px] mx-auto rounded-2xl shadow-xl"
        />
        <img
          ref={desktopImgRef}
          src={hero.desktopImage}
          alt={hero.imageAlt}
          width={1328}
          height={982}
          fetchPriority="high"
          className="hidden sm:block w-full h-auto max-w-[1200px] mx-auto rounded-3xl shadow-2xl"
        />
      </div>

      <DemoModal open={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
    </section>
  );
};

export default HeroSection;
