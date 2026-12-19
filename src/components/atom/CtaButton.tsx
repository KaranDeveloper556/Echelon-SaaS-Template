import gsap from "gsap";
import { useEffect, useRef } from "react";

interface CtaButtonProps {
  value: string;
  btnNumber: number;
  classes?: String;
}

const CtaButton = ({ value, btnNumber, classes }: CtaButtonProps) => {
  const btnRef = useRef<HTMLButtonElement | null>(null);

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
    <button
      ref={btnRef}
      className={`relative bg-gradient-to-tr from-secondary-700 via-black/90 to-secondary-700 px-4 sm:px-8 py-2 sm:py-3 rounded-[10px] overflow-hidden text-gray-200 shadow-lg transition-all text-center cursor-pointer ${classes}`}
      type="button"
    >
      <p className="font-heading font-bold text-sm sm:text-lg md:text-xl z-5 relative -translate-x-1">
        {value}
        <span className=" font-medium text-[10px] absolute top-[-10%] left-[100%] z-10">
          {btnNumber}
        </span>
      </p>

      <div className="hidden md:block circ"></div>
    </button>
  );
};

export default CtaButton;
