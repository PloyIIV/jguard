"use client";

import { useRef, type ReactNode, type MouseEvent } from "react";

function onBackdrop(event: MouseEvent<HTMLDialogElement>) {
  if (event.target !== event.currentTarget) return false;
  const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
  return event.clientX < left || event.clientX > right ||
    event.clientY < top || event.clientY > bottom;
}

export function PrivacyModal({ children }: { children: ReactNode }) {
  const startedOutside = useRef(false);

  return (
    <dialog
      id="privacy-policy"
      aria-labelledby="privacy-title"
      onPointerDown={(event) => { startedOutside.current = onBackdrop(event); }}
      onPointerCancel={() => { startedOutside.current = false; }}
      onClick={(event) => {
        if (startedOutside.current && onBackdrop(event)) event.currentTarget.close();
        startedOutside.current = false;
      }}
    >
      {children}
    </dialog>
  );
}
