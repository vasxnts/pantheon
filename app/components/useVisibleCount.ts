"use client";

import { useEffect, useState } from "react";

interface Breakpoints {
  base: number;
  sm?: number;
  md?: number;
  lg: number;
}

export function useVisibleCount({ base, sm, md, lg }: Breakpoints): number {
  const [count, setCount] = useState(lg);

  useEffect(() => {
    const mqLg = window.matchMedia("(min-width: 1024px)");
    const mqMd = window.matchMedia("(min-width: 768px)");
    const mqSm = window.matchMedia("(min-width: 640px)");

    const update = () => {
      if (mqLg.matches) setCount(lg);
      else if (mqMd.matches && md !== undefined) setCount(md);
      else if (mqSm.matches && sm !== undefined) setCount(sm);
      else setCount(base);
    };

    update();
    mqLg.addEventListener("change", update);
    mqMd.addEventListener("change", update);
    mqSm.addEventListener("change", update);
    return () => {
      mqLg.removeEventListener("change", update);
      mqMd.removeEventListener("change", update);
      mqSm.removeEventListener("change", update);
    };
  }, [base, sm, md, lg]);

  return count;
}
