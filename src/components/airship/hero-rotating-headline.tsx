"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const CYCLE_MS = 3800;
const WIPE_MS = 450;

export function HeroRotatingHeadline({
  prefix,
  words,
  className,
}: {
  prefix: string;
  words: readonly string[];
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"show" | "exit" | "enter">("show");

  useEffect(() => {
    let enterTimer: ReturnType<typeof setTimeout>;
    let showTimer: ReturnType<typeof setTimeout>;

    const cycle = setInterval(() => {
      setPhase("exit");
      enterTimer = setTimeout(() => {
        setIndex((i) => (i + 1) % words.length);
        setPhase("enter");
        showTimer = setTimeout(() => setPhase("show"), WIPE_MS);
      }, WIPE_MS);
    }, CYCLE_MS);

    return () => {
      clearInterval(cycle);
      clearTimeout(enterTimer);
      clearTimeout(showTimer);
    };
  }, [words.length]);

  return (
    <h1 className={className}>
      {prefix}{" "}
      <span className="text-[#a89bff]">&apos;</span>
      <span
        className="relative inline-block overflow-hidden align-bottom text-[#a89bff]"
        style={{ minWidth: `${Math.max(words[0].length, words[1].length)}ch` }}
      >
        <span
          className={cn(
            "inline-block will-change-[clip-path]",
            phase === "exit" && "animate-word-wipe-out",
            phase === "enter" && "animate-word-wipe-in"
          )}
        >
          {words[index]}
        </span>
      </span>
      <span className="text-[#a89bff]">&apos;</span>
    </h1>
  );
}
