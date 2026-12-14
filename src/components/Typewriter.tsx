"use client";
import { useEffect, useState } from "react";
const phrases = ["Full Stack Developer", "Web Application Developer", "Mobile App Developer", "Digital Product Builder", "Problem Solver"];
export function Typewriter() {
  const [s, set] = useState({ i: 0, n: phrases[0].length, del: false });
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const word = phrases[s.i];
    const full = !s.del && s.n === word.length;
    const t = setTimeout(() => {
      if (full) set({ ...s, del: true });
      else if (s.del && s.n === 0) set({ i: (s.i + 1) % phrases.length, n: 0, del: false });
      else set({ ...s, n: s.n + (s.del ? -1 : 1) });
    }, full ? 1500 : s.del ? 40 : 80);
    return () => clearTimeout(t);
  }, [s]);
  return <p className="min-h-8 text-xl font-medium" aria-label="Full Stack Web and Mobile Developer"><span aria-hidden>{phrases[s.i].slice(0, s.n)}<span className="cursor">|</span></span></p>;
}
