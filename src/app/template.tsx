import type { ReactNode } from "react";
import { PageTransitionWrapper } from "@/components/motion/MotionPrimitives";

export default function Template({ children }: { children: ReactNode }) {
  return <PageTransitionWrapper>{children}</PageTransitionWrapper>;
}
