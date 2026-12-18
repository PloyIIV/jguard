"use client";

import type { ReactNode } from "react";
import "./shiny-button.css";

interface ShinyButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export function ShinyButton({ children, href, onClick, className }: ShinyButtonProps) {
  const classes = className ? `shiny-cta ${className}` : "shiny-cta";
  const label = <span className="shiny-cta__label">{children}</span>;

  return href ? (
    <a className={classes} href={href} onClick={onClick}>{label}</a>
  ) : (
    <button className={classes} onClick={onClick} type="button">{label}</button>
  );
}
