import type { ReactNode } from "react";

const Badge = ({
  children,
  tone = "teal",
}: {
  children: ReactNode;
  tone?: string;
}) => <span className={`badge badge-${tone}`}>{children}</span>;

export default Badge;
