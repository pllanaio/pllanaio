"use client";

import { createContext, useContext, type ReactNode } from "react";

// The layout supplies the controller once. Mount it with each page so a
// navigation or an error recovery always binds the current page's scenes.
export const MotionContext = createContext<ReactNode>(null);

export function PageMotion() {
  return useContext(MotionContext);
}
