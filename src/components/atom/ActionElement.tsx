import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { isExternalUrl } from "../../utils/content";

export interface ActionProps {
  to?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}

interface ActionElementProps extends ActionProps {
  elementRef?: (el: HTMLElement | null) => void;
  className: string;
  children: ReactNode;
}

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
