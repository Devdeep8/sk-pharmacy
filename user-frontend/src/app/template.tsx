import type { ReactNode } from "react";

// Next remounts the template on segment changes while the header and footer persist.
export default function PageTransition({ children }: { children: ReactNode }) {
  return <div className="route-content">{children}</div>;
}
