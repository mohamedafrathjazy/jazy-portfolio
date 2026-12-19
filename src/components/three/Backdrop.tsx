"use client";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { useCanRender3D } from "@/lib/hooks";
import { NetworkFallback } from "./NetworkFallback";

const NetworkScene = dynamic(() => import("./NetworkScene"), { ssr: false, loading: () => null });

/** Chooses the WebGL scene on capable desktops, the SVG network everywhere else. */
export function Backdrop({ count }: { count?: number }) {
  const can3D = useCanRender3D();
  const { resolvedTheme } = useTheme();
  return can3D ? <NetworkScene light={resolvedTheme === "light"} count={count} /> : <NetworkFallback />;
}
