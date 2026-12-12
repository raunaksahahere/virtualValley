"use client";

import { useEffect, useRef, useState } from "react";

const RADIUS = 20;
const NOTCH_W = 68;
const NOTCH_H = 60;

function outline(w: number, h: number) {
  const r = RADIUS;
  const i = 0.5; // keeps the 1px stroke inside the box
  return `M${NOTCH_W + r} ${i}H${w - r}A${r} ${r} 0 0 1 ${w - i} ${r}V${h - r}A${r} ${r} 0 0 1 ${w - r} ${h - i}H${r}A${r} ${r} 0 0 1 ${i} ${h - r}V${NOTCH_H + r}A${r} ${r} 0 0 1 ${r} ${NOTCH_H}H${NOTCH_W - r}A${r} ${r} 0 0 0 ${NOTCH_W} ${NOTCH_H - r}V${r}A${r} ${r} 0 0 1 ${NOTCH_W + r} ${i}Z`;
}

/** Outlined card with its number sitting in a cut-out corner. Fills lime on hover and focus. */
export default function NotchedCard({
  label,
  className = "",
  children,
  ...props
}: { label: string } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const ref = useRef<HTMLButtonElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const box = entry.target as HTMLElement;
      setSize({ w: box.offsetWidth, h: box.offsetHeight });
    });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <button ref={ref} type="button" className={`group relative text-left ${className}`} {...props}>
      {size.w > 0 ? (
        <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox={`0 0 ${size.w} ${size.h}`}>
          <path
            d={outline(size.w, size.h)}
            className="fill-transparent stroke-white/70 transition-[fill,stroke] duration-500 hoverable:group-hover:fill-lime hoverable:group-hover:stroke-lime hoverable:group-focus-visible:fill-lime"
          />
        </svg>
      ) : null}
      <span className="absolute left-0 top-0 flex h-[52px] w-[60px] items-center justify-center text-base text-white">{label}</span>
      {children}
    </button>
  );
}
