import gsap from "gsap";
import { useEffect, useRef } from "react";

interface ButtonProps {
  value: React.ReactNode;
  classes?: String;
}

const Button = ({ value, classes }: ButtonProps) => {
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const innerBtnRef = useRef<HTMLDivElement | null>(null);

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
    <button
      ref={btnRef}
      type="button"
      className={`relative p-1 bg-gradient-to-tr from-secondary-700 via-black/90 to-secondary-700 shadow-lg transition-all text-center cursor-pointer rounded-[10px] ${classes}`}
    >
      <div
        ref={innerBtnRef}
        className="
          bg-gradient-to-tr from-secondary-400 via-white/90 to-secondary-400 text-black font-heading font-bold px-3 sm:px-7 py-1 sm:py-2 transition-all rounded-[6px] text-sm sm:text-lg md:text-xl
        "
      >
        {value}
      </div>
    </button>
  );
};

export default Button;
