import { useRef } from "react";
import { NavLink } from "react-router-dom";
import gsap from "gsap";

interface CustomNavLinkButtonProps {
  value: React.ReactNode;
  to: string;
  className?: string;
  variant?: "light" | "dark";
  onLinkClick?: () => void;
}

const CustomNavLinkButton = ({
  value,
  to,
  className,
  variant = "light",
  onLinkClick,
}: CustomNavLinkButtonProps) => {
  const linesTrackRef = useRef<HTMLDivElement | null>(null);

  const lineColorRefs = useRef<(HTMLDivElement | null)[]>([null, null]);

  const defaultColor = variant === "light" ? "#4b5563" : "#99a1af";
  const hoverColor =
    variant === "light" ? "var(--color-secondary-darkest)" : "#fff";

  const handleMouseEnter = () => {
    gsap.to(linesTrackRef.current, {
      x: "-50%",
      duration: 0.35,
      ease: "power3.out",
    });

    const els = lineColorRefs.current.filter(
      (el): el is HTMLDivElement => el !== null,
    );

    gsap.to(els, {
      backgroundColor: hoverColor,
      duration: 0.25,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(linesTrackRef.current, {
      x: "0%",
      duration: 0.35,
      ease: "power3.out",
    });

    const els = lineColorRefs.current.filter(
      (el): el is HTMLDivElement => el !== null,
    );

    gsap.to(els, {
      backgroundColor: defaultColor,
      duration: 0.25,
      ease: "power2.out",
    });
  };

  return (
    <NavLink
      to={to}
      className={`relative transition-all ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onLinkClick}
    >
      {({ isActive }) => (
        <div className="relative capitalize">
          <span
            className={`block ${
              variant === "light"
                ? isActive
                  ? "text-primary-700"
                  : "text-gray-700 hover:text-secondary-darkest"
                : isActive
                  ? "text-secondary-400"
                  : "text-gray-400 hover:text-white"
            }`}
          >
            {value}
          </span>

          <div
            className="absolute left-0 bottom-0 w-full h-[1.5px] overflow-hidden"
            aria-hidden="true"
          >
            <div ref={linesTrackRef} className="flex w-[200%] h-full gap-2">
              {/* Line 1 */}
              <div
                ref={(el) => {
                  lineColorRefs.current[0] = el;
                }}
                className="w-full h-full rounded-full"
                style={{ backgroundColor: defaultColor }}
              />

              {/* Line 2 */}
              <div
                ref={(el) => {
                  lineColorRefs.current[1] = el;
                }}
                className="w-full h-full rounded-full"
                style={{ backgroundColor: defaultColor }}
              />
            </div>
          </div>
        </div>
      )}
    </NavLink>
  );
};

export default CustomNavLinkButton;
