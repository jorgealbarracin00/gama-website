"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function Filter({
  options,
  children,
}: {
  options: string[];
  children: ReactNode;
}) {
  const group = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState("All");
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    const reset = () => setValue("All");
    window.addEventListener("hashchange", reset);
    return () => window.removeEventListener("hashchange", reset);
  }, []);
  useEffect(() => {
    const cards =
      group.current?.querySelectorAll<HTMLElement>("[data-devices]") || [];
    let total = 0;
    cards.forEach((card) => {
      card.hidden =
        value !== "All" && !card.dataset.devices?.split(" ").includes(value);
      if (!card.hidden) total++;
    });
    setCount(total);
  }, [value]);
  return (
    <div ref={group}>
      <div
        className="filters"
        hidden={count === null}
        role="group"
        aria-label="Filter by platform"
      >
        {["All", ...options].map((d) => (
          <button
            type="button"
            key={d}
            aria-pressed={value === d}
            onClick={() => setValue(d)}
          >
            {d}
          </button>
        ))}
        <span role="status">
          {count} {count === 1 ? "product" : "products"}
        </span>
      </div>
      {children}
    </div>
  );
}
export function Menu({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  return (
    <details
      ref={ref}
      className="market-menu"
      onKeyDown={(e) => {
        if (e.key === "Escape" && ref.current) {
          ref.current.open = false;
          ref.current.querySelector("summary")?.focus();
        }
      }}
    >
      <summary>
        Menu <span aria-hidden>☰</span>
      </summary>
      <div
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a") && ref.current)
            ref.current.open = false;
        }}
      >
        {children}
      </div>
    </details>
  );
}
