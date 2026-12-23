"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, usePlaying } from "@/lib/hooks";

/** Each layer of the design, with its Figma size and the line of code it becomes. */
const layers = [
  { key: "badge", name: "Badge", size: "92 × 22", code: ['<Badge tone="brand">', "Most popular", "</Badge>"] },
  { key: "title", name: "Title", size: "64 × 28", code: ["<h3>", "{plan.name}", "</h3>"] },
  { key: "price", name: "Price", size: "128 × 40", code: ["<Price ", "amount={plan.price} per=\"month\"", " />"] },
  { key: "list", name: "Features", size: "168 × 70", code: ["<FeatureList ", "items={plan.features}", " />"] },
  { key: "cta", name: "Button", size: "168 × 38", code: ['<Button size="lg">', "Start free trial", "</Button>"] },
] as const;

type LayerKey = (typeof layers)[number]["key"];

const devices = ["Desktop", "Phone"] as const;
const TICK_MS = 2200;

const plans = [
  { name: "Basic", price: 9, features: ["1 store", "Email support", "Basic reports"] },
  { name: "Pro", price: 29, features: ["5 stores", "Live chat support", "Full reports"] },
];

/** The pricing card. `mark` names the layer to outline, so the same card serves design and page. */
function Card({
  plan,
  featured,
  mark,
}: {
  plan: (typeof plans)[number];
  featured?: boolean;
  mark?: LayerKey;
}) {
  const at = (key: LayerKey) => (mark === key ? "on" : undefined);
  return (
    <div className={featured ? "pc ft" : "pc"}>
      {featured ? (
        <span className="bd" data-m={at("badge")}>
          Most popular
        </span>
      ) : (
        <span className="bd ghost">Starter</span>
      )}
      <b className="tt" data-m={at("title")}>
        {plan.name}
      </b>
      <div className="pr" data-m={at("price")}>
        ${plan.price}
        <small>/month</small>
      </div>
      {/* Not ul/li: the service cards style every li inside them. */}
      <div className="fl" data-m={at("list")}>
        {plan.features.map((f) => (
          <span key={f}>{f}</span>
        ))}
      </div>
      <span className="ct" data-m={at("cta")}>
        Start free trial
      </span>
    </div>
  );
}

export function DesignCodeDemo() {
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, 0.3);
  const { playing, stop } = usePlaying();
  const [tick, setTick] = useState(0);
  const [picked, setPicked] = useState<{ layer: number; device: number } | null>(null);

  // Walk through the layers on its own, and switch device after each round, until the visitor takes over.
  useEffect(() => {
    if (!playing || !inView || picked) return;
    const timer = setInterval(() => setTick((t) => t + 1), TICK_MS);
    return () => clearInterval(timer);
  }, [playing, inView, picked]);

  const layer = picked?.layer ?? tick % layers.length;
  const device = picked?.device ?? Math.floor(tick / layers.length) % devices.length;
  const current = layers[layer];

  const choose = (next: { layer?: number; device?: number }) => {
    stop();
    setPicked({ layer: next.layer ?? layer, device: next.device ?? device });
  };

  return (
    <div className="d2c" ref={root}>
      <div className="d2s">
        <div className="fg" aria-hidden="true">
          <span className="tag">
            <i />
            Figma · Pricing / Pro
          </span>
          <div className="art">
            <Card plan={plans[1]} featured mark={current.key} />
            <span className="sz" data-k={current.key}>
              {current.name} · {current.size}
            </span>
          </div>
        </div>

        <div className="arw" aria-hidden="true">
          <span>TSX</span>
        </div>

        <div className="br" data-d={devices[device]}>
          <div className="bt">
            <span className="dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="url">yourshop.com/pricing</span>
            <div className="dv" role="group" aria-label="Screen size">
              {devices.map((name, i) => (
                <button key={name} aria-pressed={i === device} onClick={() => choose({ device: i })}>
                  {name}
                </button>
              ))}
            </div>
          </div>
          <div className="pg" aria-hidden="true">
            <div className="cards">
              <Card plan={plans[0]} />
              <Card plan={plans[1]} featured mark={current.key} />
            </div>
          </div>
        </div>
      </div>

      <div className="d2b">
        <div className="ly" role="group" aria-label="Design layers">
          {layers.map((item, i) => (
            <button key={item.key} aria-pressed={i === layer} onClick={() => choose({ layer: i })}>
              {item.name}
            </button>
          ))}
        </div>
        <code className="ln" aria-live="polite">
          <span className="no">PricingCard.tsx</span>
          <span className="k">{current.code[0]}</span>
          <span className="s">{current.code[1]}</span>
          <span className="k">{current.code[2]}</span>
        </code>
      </div>
    </div>
  );
}
