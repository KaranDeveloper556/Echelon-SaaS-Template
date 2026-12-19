import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { isExternalUrl } from "../../utils/content";

export interface ActionProps {
  /** Internal path ("/pricing") or full URL. When set, renders a link. */
  to?: string;
  /** Runs on click. Without `to`, renders a <button>. */
  onClick?: () => void;
  type?: "button" | "submit";
  /** Only applies when rendered as a <button>. */
  disabled?: boolean;
}

interface ActionElementProps extends ActionProps {
  elementRef?: (el: HTMLElement | null) => void;
  className: string;
  children: ReactNode;
}

// Renders a router <Link>, an <a> or a <button> with the same look,
// so styled buttons can navigate, open URLs or run actions.
const ActionElement = ({
  to,
  onClick,
  type = "button",
  disabled,
  elementRef,
  className,
  children,
}: ActionElementProps) => {
  if (to && isExternalUrl(to)) {
    return (
      <a ref={elementRef} href={to} onClick={onClick} className={className}>
        {children}
      </a>
    );
  }

  if (to) {
    return (
      <Link ref={elementRef} to={to} onClick={onClick} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button
      ref={elementRef}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${className} disabled:cursor-not-allowed disabled:opacity-60`}
    >
      {children}
    </button>
  );
};

export default ActionElement;
