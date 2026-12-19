import gsap from "gsap";
import { useEffect, useRef } from "react";
import ActionElement, { type ActionProps } from "./ActionElement";

interface CtaButtonProps extends ActionProps {
  value: string;
  /** Optional small superscript badge, e.g. a count of new items. */
  badge?: string | number;
  classes?: string;
}

const CtaButton = ({
  value,
  badge,
  classes = "",
  ...action
}: CtaButtonProps) => {
  const btnRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const btn = btnRef.current;
    if (!btn) return;

    const handleEnter = () => {
      gsap.to(btn, {
        color: "#ffffff",
        scale: 1.02,
        borderRadius: "100px",
        duration: 0.2,
        ease: "power1",
      });
    };

    const handleLeave = () => {
      gsap.to(btn, {
        color: "#e5e7eb",
        scale: 1,
        borderRadius: "10px",
        duration: 0.2,
        ease: "power1",
      });
    };

    btn.addEventListener("mouseenter", handleEnter);
    btn.addEventListener("mouseleave", handleLeave);

    // cleanup
    return () => {
      btn.removeEventListener("mouseenter", handleEnter);
      btn.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <ActionElement
      {...action}
      elementRef={(el) => {
        btnRef.current = el;
      }}
      className={`relative inline-block bg-gradient-to-tr from-secondary-700 via-black/90 to-secondary-700 px-4 sm:px-8 py-2 sm:py-3 rounded-[10px] overflow-hidden text-gray-200 shadow-lg transition-all text-center cursor-pointer ${classes}`}
    >
      <span className="block font-heading font-bold text-sm sm:text-lg md:text-xl z-5 relative">
        {value}
        {badge !== undefined && (
          <span className="font-medium text-[10px] absolute top-[-10%] left-[100%] z-10">
            {badge}
          </span>
        )}
      </span>
    </ActionElement>
  );
};

export default CtaButton;
