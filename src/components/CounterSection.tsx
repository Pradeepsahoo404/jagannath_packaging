"use client";

import { useEffect, useMemo, useState } from "react";
import { Container } from "@/components/ui/container";
import { FadeIn } from "@/components/ui/motion";

function useCountUp(to: number, durationMs = 900) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / durationMs);
      setValue(Math.round(to * p));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, durationMs]);

  return value;
}

export function CounterSection() {
  const stats = useMemo(
    () => [
      { label: "Happy Clients", value: 500, suffix: "+" },
      { label: "Orders Delivered", value: 1000, suffix: "+" },
      { label: "Years Experience", value: 10, suffix: "+" },
      { label: "Quality Assurance", value: 100, suffix: "%" },
    ],
    [],
  );

  return (
    <section className="py-16 sm:py-20 border-t border-black/5 bg-white">
      <Container>
        <FadeIn className="rounded-3xl bg-[#0A2540] p-8 ring-1 ring-black/10 shadow-[--color-shadow] sm:p-10">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => {
              const v = useCountUp(s.value);
              return (
                <div
                  key={s.label}
                  className="rounded-2xl bg-white/8 p-5 ring-1 ring-white/15"
                >
                  <p className="text-3xl font-semibold tracking-tight text-white">
                    {v}
                    <span className="text-[--color-accent]">{s.suffix}</span>
                  </p>
                  <p className="mt-2 text-sm text-white/75">{s.label}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-6 text-xs leading-6 text-white/70">
            Built to showcase trust signals for B2B procurement and client confidence.
          </p>
        </FadeIn>
      </Container>
    </section>
  );
}

