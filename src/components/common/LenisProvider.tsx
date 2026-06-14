"use client";

import { LenisContext } from "./LenisContext";

export default function LenisProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <LenisContext.Provider value={null}>{children}</LenisContext.Provider>;
}

export { LenisContext };
