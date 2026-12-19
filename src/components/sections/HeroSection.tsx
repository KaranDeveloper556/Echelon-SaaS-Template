import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

import { Link } from "react-router-dom";
import {
  DesktopDashboardImg,
  MobileDashboardImg,
  TrustedUsers,
} from "../../assets";

import { Button, CtaButton } from "../index";
import { FaArrowRight } from "react-icons/fa6";

const HeroSection = () => {
  const mobileImgRef = useRef(null);
  const desktopImgRef = useRef(null);

  useEffect(() => {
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
          <div className="hero-animated-lines pointer-events-none absolute inset-0">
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
              to="/"
              className="features-box flex justify-center items-center gap-2 my-2 py-1.5 sm:py-2 px-3 sm:px-4 max-sm:text-[.7rem] text-sm text-white rounded-full transition-all bg-gradient-to-tr from-secondary-700 via-black/90 to-secondary-700 backdrop-blur-3xl"
            >
              <span>🚀 | Introducing AI-Powered Task Suggestions</span>
              <FaArrowRight className="-rotate-45" />
            </Link>

            {/* Trusted Users */}
            <div className="trusted-user-box px-3 sm:px-4 py-2 flex items-center gap-2 rounded-full bg-primary-300/20">
              <div className="flex items-center">
                {TrustedUsers.map((user, index) => (
                  <img
                    key={index}
                    src={user}
                    alt={`Trusted user ${index + 1}`}
                    className={`w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full border border-primary-dark ${
                      index !== 0 ? "-ml-2 sm:-ml-3 md:-ml-4" : ""
                    }`}
                  />
                ))}
              </div>
              <p className="text-xs sm:text-sm md:text-md font-semibold whitespace-nowrap">
                Trusted by 1000+ teams
              </p>
            </div>

            {/* Headings */}
            <div className="hero-headings relative flex justify-center items-center flex-col">
              <div className="hero-main-heading relative text-[11vw] sm:text-[8vw] xl:text-[6.5rem] tracking-tight leading-none font-heading font-extrabold text-center z-[2]">
                <p className="text-bg-color-hero">
                  Centralize Your Team's Chat
                </p>
                <p className="text-bg-color-hero">And Projects in One Place</p>
              </div>

              <div className="Shiny-effect-light" />

              <div className="hero-sub-heading my-1 px-2 text-center text-sm sm:text-md md:text-lg text-gray-600 max-w-[30rem] md:max-w-[40rem] z-[2]">
                Echelon helps small teams and startups stay productive by
                combining <b className="text-primary-700">lightweight chat</b>,{" "}
                <b className="text-primary-700">task management</b>, and{" "}
                <b className="text-primary-700">team collaboration</b> tools
                into a single platform.
              </div>
            </div>

            <div className="hero-btns my-2 flex items-center gap-2">
              <CtaButton value="Get Started" btnNumber={24} />
              <Button value="Watch Demo" />
            </div>
          </div>
        </div>
      </div>

      {/* ================= DASHBOARD (NO LINES) ================= */}
      <div className="relative w-full px-3 sm:px-6 md:px-10 mt-6 perspective-[1200px]">
        <img
          ref={mobileImgRef}
          src={MobileDashboardImg}
          alt="Dashboard mobile view"
          className="block sm:hidden w-full max-w-[420px] mx-auto rounded-2xl shadow-xl"
        />
        <img
          ref={desktopImgRef}
          src={DesktopDashboardImg}
          alt="Dashboard desktop view"
          className="hidden sm:block w-full max-w-[1200px] mx-auto rounded-3xl shadow-2xl"
        />
      </div>
    </section>
  );
};

export default HeroSection;