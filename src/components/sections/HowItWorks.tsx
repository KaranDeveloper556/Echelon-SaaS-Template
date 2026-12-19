import { useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { IconType } from "react-icons";
import {
  FiCheck,
  FiCheckCircle,
  FiLayout,
  FiMessageSquare,
  FiTrello,
  FiUserPlus,
  FiZap,
} from "react-icons/fi";
import SectionHeading from "../molecules/SectionHeading";
import { siteContent } from "../../content/siteContent";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Icon names you can use for steps in siteContent.howItWorks.
const stepIcons: Record<string, IconType> = {
  workspace: FiLayout,
  invite: FiUserPlus,
  board: FiTrello,
  chat: FiMessageSquare,
  rocket: FiZap,
  check: FiCheckCircle,
};

const { howItWorks } = siteContent;

const HowItWorks = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions as {
            isDesktop: boolean;
            reduceMotion: boolean;
          };
          if (reduceMotion) return;

          gsap.from(".hiw-step", {
            y: 60,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.15,
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 75%",
            },
          });

          const progressAxis = isDesktop ? "scaleX" : "scaleY";
          gsap.fromTo(
            isDesktop ? ".hiw-progress-x" : ".hiw-progress-y",
            { [progressAxis]: 0 },
            {
              [progressAxis]: 1,
              ease: "none",
              scrollTrigger: {
                trigger: containerRef.current,
                start: "top 70%",
                end: "bottom 60%",
                scrub: true,
              },
            },
          );
        },
      );

      return () => mm.revert();
    },
    { scope: containerRef },
  );

  return (
    <section className="how-it-works relative px-4 py-16 sm:px-6 md:px-10">
      <SectionHeading
        label={howItWorks.label}
        heading={howItWorks.heading}
        description={howItWorks.description}
      />

      <div ref={containerRef} className="relative mx-auto max-w-[90rem]">
        {/* Progress track - desktop (horizontal) */}
        <div
          aria-hidden="true"
          className="absolute top-8 left-[12.5%] right-[12.5%] hidden h-[2px] bg-primary-200 lg:block"
        >
          <div className="hiw-progress-x h-full w-full origin-left bg-primary-600" />
        </div>

        {/* Progress track - mobile & tablet (vertical) */}
        <div
          aria-hidden="true"
          className="absolute top-8 bottom-8 left-8 w-[2px] -translate-x-1/2 bg-primary-200 lg:hidden"
        >
          <div className="hiw-progress-y h-full w-full origin-top bg-primary-600" />
        </div>

        <ol className="relative grid gap-6 lg:grid-cols-4">
          {howItWorks.steps.map((step, index) => {
            const Icon = stepIcons[step.icon] ?? FiCheckCircle;
            return (
              <li
                key={step.title}
                className="hiw-step relative flex gap-5 lg:flex-col lg:items-center"
              >
                <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-black text-secondary-400 shadow-lg ring-4 ring-primary-100">
                  <Icon size={28} aria-hidden="true" />
                </div>

                <div className="flex w-full flex-1 flex-col rounded-3xl border-2 border-gray-200 bg-white/70 p-6 shadow-xl backdrop-blur">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-heading text-sm font-bold uppercase tracking-wider text-primary-600">
                      {howItWorks.stepLabel}{" "}
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <span className="rounded-full bg-secondary-300 px-3 py-1 text-xs font-bold text-secondary-darkest">
                      {step.time}
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-2xl font-extrabold leading-tight text-gray-900">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm text-gray-600 sm:text-base">
                    {step.description}
                  </p>

                  <ul className="mt-5 flex flex-col gap-2 border-t border-gray-200 pt-4">
                    {step.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2 text-sm font-semibold text-gray-800"
                      >
                        <FiCheck
                          className="shrink-0 text-primary-600"
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default HowItWorks;
