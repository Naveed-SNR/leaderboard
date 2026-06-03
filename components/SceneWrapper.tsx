"use client";

import dynamic from "next/dynamic";

export const Scene = dynamic(
  () => import("@/components/Scene").then((m) => m.Scene),
  { ssr: false }
);
