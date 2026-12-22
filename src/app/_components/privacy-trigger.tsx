"use client";

import type { ReactNode } from "react";

export function PrivacyTrigger({ children, className = "" }: { children: ReactNode; className?: string }) {
  function openPolicy() {
    const dialog = document.getElementById("privacy-policy");
    if (dialog instanceof HTMLDialogElement) {
      dialog.showModal();
      dialog.scrollTop = 0;
    }
  }

  return (
    <button type="button" aria-haspopup="dialog" aria-controls="privacy-policy"
      className={`privacy-trigger ${className}`} onClick={openPolicy}>
      {children}
    </button>
  );
}
