"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { goals, leftTools, rightTools, type Tool } from "@/data/tools";
import { css } from "@/lib/css";
import { useInView, usePlaying } from "@/lib/hooks";

const GOAL_MS = 4500;

/** Line icons for tools without a logo file in public/icons. */
const lineIcons: Record<string, ReactNode> = {
  "DNS and SSL": (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </>
  ),
  mailcow: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 7 9-7" />
    </>
  ),
  bKash: (
    <>
      <rect x="7" y="2" width="10" height="20" rx="2" />
      <path d="M11 18h2" />
    </>
  ),
};

function ToolIcon({ tool }: { tool: Tool }) {
  if (tool.icon)
    return <Image src={`/icons/${tool.icon}.svg`} alt="" width={30} height={30} />;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#525866"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {lineIcons[tool.name]}
    </svg>
  );
}

function ToolColumn({
  id,
  tools,
  active,
}: {
  id: string;
  tools: Tool[];
  active: string[];
}) {
  const middle = (tools.length - 1) / 2;
  return (
    <div className="side" id={id}>
      {tools.map((tool, i) => {
        // Tiles in the middle sit further out, so each column bends around the card.
        const offset = Math.round((1 - ((i - middle) / middle) ** 2) * 34);
        return (
          <b
            key={tool.name}
            className={active.includes(tool.name) ? "on" : undefined}
            style={css({ "--o": `${offset}%` })}
          >
            <ToolIcon tool={tool} />
            <span>{tool.name}</span>
          </b>
        );
      })}
    </div>
  );
}

/** One curved line from each active tile to the card in the middle. */
function measureWires(map: HTMLElement, hub: HTMLElement) {
  const m = map.getBoundingClientRect();
  const h = hub.getBoundingClientRect();
  return [...map.querySelectorAll(".side .on")].map((tile) => {
    const r = tile.getBoundingClientRect();
    const isLeft = r.left < h.left;
    const x1 = (isLeft ? r.right : r.left) - m.left;
    const y1 = r.top + r.height / 2 - m.top;
    const x2 = (isLeft ? h.left : h.right) - m.left;
    const share = Math.max(0.12, Math.min(0.88, y1 / m.height));
    const y2 = h.top - m.top + h.height * share;
    const bend = (x2 - x1) / 2;
    return `M${x1} ${y1}C${x1 + bend} ${y1} ${x2 - bend} ${y2} ${x2} ${y2}`;
  });
}

export function Tools() {
  const map = useRef<HTMLDivElement>(null);
  const hub = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  const [wires, setWires] = useState<string[]>([]);
  const inView = useInView(map, 0.3);
  const { playing, toggle, stop } = usePlaying();
  const goal = goals[selected];

  const measure = useCallback(() => {
    if (map.current && hub.current) setWires(measureWires(map.current, hub.current));
  }, []);

  useLayoutEffect(measure, [measure, selected]);

  useEffect(() => {
    if (!map.current) return;
    const observer = new ResizeObserver(measure);
    observer.observe(map.current);
    return () => observer.disconnect();
  }, [measure]);

  useEffect(() => {
    if (!playing || !inView) return;
    const timer = setInterval(() => setSelected((i) => (i + 1) % goals.length), GOAL_MS);
    return () => clearInterval(timer);
  }, [playing, inView]);

  return (
    <section className="band" id="stack">
      <div className="in">
        <h2>Tools I work with</h2>
        <p>Pick what you want to build and see what I would build it with.</p>
        <div className="pick">
          <div role="group" aria-label="What to build" style={{ display: "contents" }}>
            {goals.map((item, i) => (
              <button
                key={item.name}
                aria-pressed={i === selected}
                onClick={() => {
                  stop();
                  setSelected(i);
                }}
              >
                {item.name}
              </button>
            ))}
          </div>
          <button id="auto" onClick={toggle}>
            {playing ? "Pause" : "Play"}
          </button>
        </div>
        <div id="map" ref={map}>
          <svg id="wires" aria-hidden="true">
            {wires.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </svg>
          <ToolColumn id="ls" tools={leftTools} active={goal.tools} />
          <div id="hub" ref={hub}>
            <h3>{goal.name}</h3>
            <p>{goal.text}</p>
            <span>{goal.tools.length} tools</span>
          </div>
          <ToolColumn id="rs" tools={rightTools} active={goal.tools} />
        </div>
      </div>
    </section>
  );
}
