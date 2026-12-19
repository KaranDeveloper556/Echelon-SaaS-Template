import gsap from "gsap";
import { useEffect, useRef } from "react";
import ActionElement, { type ActionProps } from "./ActionElement";

interface ButtonProps extends ActionProps {
  value: React.ReactNode;
  classes?: string;
}

const Button = ({ value, classes = "", ...action }: ButtonProps) => {
  const btnRef = useRef<HTMLElement | null>(null);
  const innerBtnRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const btn = btnRef.current;
    const inner = innerBtnRef.current;

    if (!btn || !inner) return;

    const handleEnter = () => {
      gsap.to(btn, {
        scale: 1.02,
        borderRadius: "100px",
        duration: 0.25,
        ease: "power2.out",
      });

      gsap.to(inner, {
        scale: 1.02,
        borderRadius: "100px",
        duration: 0.25,
        ease: "power2.out",
      });
    };

    const handleLeave = () => {
      gsap.to(btn, {
        scale: 1,
        borderRadius: "10px",
        duration: 0.25,
        ease: "power2.out",
      });

      gsap.to(inner, {
        scale: 1,
        borderRadius: "6px",
        duration: 0.25,
        ease: "power2.out",
      });
    };

    btn.addEventListener("mouseenter", handleEnter);
    btn.addEventListener("mouseleave", handleLeave);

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
      className={`relative inline-block p-1 bg-gradient-to-tr from-secondary-700 via-black/90 to-secondary-700 shadow-lg transition-all text-center cursor-pointer rounded-[10px] ${classes}`}
    >
      <span
        ref={innerBtnRef}
        className="
          block bg-gradient-to-tr from-secondary-400 via-white/90 to-secondary-400 text-black font-heading font-bold px-3 sm:px-7 py-1 sm:py-2 transition-all rounded-[6px] text-sm sm:text-lg md:text-xl
        "
      >
        {value}
      </span>
    </ActionElement>
  );
};

export default Button;
