import type { ReactNode } from "react";
import { PageTransition } from "@/components/ui/MotionPrimitives";

export default function LokasiTemplate({ children }: { children: ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
