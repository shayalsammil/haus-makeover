import type { ReactNode } from "react";

const Label = ({ children }: { children: ReactNode }) => (
  <span className="eyebrow">{children}</span>
);

export default Label;
