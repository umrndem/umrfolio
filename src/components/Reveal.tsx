import type { ElementType, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
};

export function Reveal({
  children,
  className = "",
  as: Tag = "div",
}: RevealProps) {
  return (
    <Tag className={`reveal${className ? ` ${className}` : ""}`}>
      {children}
    </Tag>
  );
}
