import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

// Counts from 0 to the numeric part of `value` when scrolled into view,
// keeping any suffix/prefix (e.g. "15+" -> 0..15 then "+").
export default function CountUp({ value, duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const match = String(value).match(/^(\D*)(\d+)(.*)$/);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || !match) return;
    const controls = animate(0, Number(match[2]), {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!match) return <span>{value}</span>;
  return (
    <span ref={ref}>
      {match[1]}
      {n}
      {match[3]}
    </span>
  );
}
