"use client";

import Image from "next/image";
import { useState } from "react";
import { css } from "@/lib/css";

/** The plan: boxes that sit exactly over the parts of the finished screen. */
const plan = [
  { name: "Menu", left: "0.00%", top: "5.79%", width: "16.67%", height: "94.21%" },
  { name: "Title", left: "18.83%", top: "8.42%", width: "15.83%", height: "5.26%" },
  { name: "Button", left: "86.00%", top: "8.42%", width: "11.83%", height: "5.26%" },
  { name: "Sales", left: "18.83%", top: "16.05%", width: "18.88%", height: "15.00%" },
  { name: "Orders", left: "38.88%", top: "16.05%", width: "18.88%", height: "15.00%" },
  { name: "Courier", left: "58.92%", top: "16.05%", width: "18.88%", height: "15.00%" },
  { name: "Stock", left: "78.96%", top: "16.05%", width: "18.88%", height: "15.00%" },
  {
    name: "Sales chart",
    left: "18.83%",
    top: "33.16%",
    width: "44.75%",
    height: "30.00%",
  },
  { name: "Payments", left: "64.75%", top: "33.16%", width: "33.08%", height: "30.00%" },
  {
    name: "Orders table",
    left: "18.83%",
    top: "65.26%",
    width: "79.00%",
    height: "29.74%",
  },
];

export function CompareDemo() {
  const [position, setPosition] = useState(42);

  return (
    <div>
      <div className="cmp" style={css({ "--x": `${position}%` })}>
        <div className="wf" aria-hidden="true">
          <div className="scr">
            {plan.map(({ name, ...place }) => (
              <i key={name} style={place}>
                {name}
              </i>
            ))}
          </div>
        </div>
        <div className="re">
          <Image
            className="scr"
            src="/images/sitebari.webp"
            width={1800}
            height={1140}
            quality={90}
            sizes="(max-width: 1000px) 100vw, 760px"
            alt="Sitebari dashboard illustration"
          />
        </div>
        <div className="bar" aria-hidden="true" />
        <input
          type="range"
          min={4}
          max={96}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Slide between design and finished page"
        />
      </div>
      <div className="lb">
        <span>Design</span>
        <span>Finished: Sitebari</span>
      </div>
    </div>
  );
}
