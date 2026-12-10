import type { ReactNode } from "react";

const Button = ({
  children,
  onClick,
  kind = "primary",
  type = "button",
  disabled = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  kind?: "primary" | "secondary" | "ghost" | "light";
  type?: "button" | "submit";
  disabled?: boolean;
}) => (
  <button
    className={`btn btn-${kind}`}
    onClick={onClick}
    type={type}
    disabled={disabled}
  >
    {children}
  </button>
);

export default Button;
