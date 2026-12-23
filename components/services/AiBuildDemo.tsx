"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, usePlaying } from "@/lib/hooks";

/** The five steps of an AI-assisted change, and what each one means for the client. */
const steps = [
  { name: "Ask", text: "You describe the feature in plain words." },
  { name: "AI draft", text: "AI writes a first draft in seconds." },
  {
    name: "I review",
    text: "I read every line. This draft worked out the discount in the browser, where anyone could change it, so I moved it to the server.",
  },
  { name: "Test", text: "Types, tests and a real checkout run before anything ships." },
  { name: "Ship", text: "It goes live the same day, and you get a short note of what changed." },
];

const STEP_MS = 3200;
const REVIEW_MS = 4600; // The review note needs longer to read.

const ASK = 0;
const DRAFT = 1;
const REVIEW = 2;
const TEST = 3;
const SHIP = 4;

const checks = ["Types", "Tests 14/14", "Security"];

export function AiBuildDemo() {
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, 0.3);
  const { playing, toggle } = usePlaying();
  const [step, setStep] = useState(ASK);

  useEffect(() => {
    if (!playing || !inView) return;
    const timer = setTimeout(
      () => setStep((s) => (s + 1) % steps.length),
      step === REVIEW ? REVIEW_MS : STEP_MS,
    );
    return () => clearTimeout(timer);
  }, [playing, inView, step]);

  const at = (from: number) => step >= from;
  const applied = at(TEST);

  return (
    <div className="aib" ref={root} data-step={step}>
      <div className="ais">
        <div className="aed" aria-hidden="true">
          <div className="atb">
            <span className="fi">TS</span>
            checkout.tsx
            <em>
              <i />
              AI pair
            </em>
          </div>
          <div className="abody">
            <div className="prm">
              <b>You</b>
              Add a coupon field to checkout. SAVE10 gives 10% off.
            </div>
            <div className="diff">
              <div className={at(DRAFT) ? "dl add vis" : "dl add"}>
                <span>+</span>
                {"<CouponField value={code} onChange={setCode} />"}
              </div>
              <div className={at(DRAFT) ? "dl add vis bad" : "dl add bad"}>
                <span>{at(REVIEW) ? "−" : "+"}</span>
                {"const total = subtotal * (code === 'SAVE10' ? 0.9 : 1);"}
              </div>
              <div className={at(REVIEW) ? "anote vis" : "anote"}>
                <b>Review</b> The browser can change this. Check the coupon on the server.
              </div>
              <div className={at(REVIEW) ? "dl add vis fix" : "dl add fix"}>
                <span>+</span>
                {"const { total } = await api.applyCoupon(cart.id, code);"}
              </div>
            </div>
            <div className="chk">
              {checks.map((name, i) => (
                <span
                  key={name}
                  className={at(TEST) ? "on" : undefined}
                  style={{ transitionDelay: at(TEST) ? `${i * 0.25}s` : "0s" }}
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="abr" aria-hidden="true">
          <div className="bt">
            <span className="dots">
              <i />
              <i />
              <i />
            </span>
            <span className="url">{at(SHIP) ? "yourshop.com/checkout" : "preview.yourshop.com/checkout"}</span>
            <span className={at(SHIP) ? "alv on" : "alv"}>Live</span>
          </div>
          <div className="co">
            <b className="h">Checkout</b>
            <div className="row">
              <span>Canvas backpack, L</span>$40
            </div>
            <div className="row">
              <span>Delivery</span>$5
            </div>
            <div className={at(REVIEW) ? "cp vis" : "cp"}>
              <span className="inp">{applied ? "SAVE10" : "Coupon code"}</span>
              <span className={applied ? "ok on" : "ok"}>{applied ? "−$4" : "Apply"}</span>
            </div>
            <div className="row tot">
              <span>Total</span>
              <span>
                {applied && <s>$45</s>}
                {applied ? "$41" : "$45"}
              </span>
            </div>
            <span className="pl">Place order</span>
          </div>
        </div>
      </div>

      <div className="aibb">
        <div className="ly" role="group" aria-label="Steps">
          {steps.map((item, i) => (
            <button
              key={item.name}
              aria-pressed={i === step}
              className={i < step ? "past" : undefined}
              onClick={() => setStep(i)}
            >
              <small>{i + 1}</small>
              {item.name}
            </button>
          ))}
          <button className="pp" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
            {playing ? "Pause" : "Play"}
          </button>
        </div>
        <p className="cap" aria-live="polite">
          {steps[step].text}
        </p>
      </div>
    </div>
  );
}
