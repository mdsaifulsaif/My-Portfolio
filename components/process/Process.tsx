"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { steps } from "@/data/process";
import { css } from "@/lib/css";
import { useInView, usePlaying } from "@/lib/hooks";
import { pieces, PhoneScreen } from "./dashboard";
import { DeployScene } from "./DeployScene";

const STAGE_WIDTH = 600;
const TALK = 0;
const BUILD = 2;
const LAUNCH = steps.length - 1;
const TALK_MS = 3500; // Short: the reader has only just scrolled here.
const STEP_MS = 4800;
const LAUNCH_MS = 7500; // Long enough to read the whole checklist.
const stepMs = (step: number) =>
  step === TALK ? TALK_MS : step === LAUNCH ? LAUNCH_MS : STEP_MS;
const COUNT_DELAY_MS = 750;
const COUNT_MS = 2000;

/** Milliseconds since the numbers began to count. Finished until `restart` is called. */
function useCountClock(reduced: boolean) {
  const [elapsed, setElapsed] = useState(COUNT_MS);
  const request = useRef(0);

  const restart = useCallback(() => {
    cancelAnimationFrame(request.current);
    if (reduced) return;
    const start = performance.now() + COUNT_DELAY_MS;
    const tick = (now: number) => {
      setElapsed(now - start);
      if (now - start < COUNT_MS) request.current = requestAnimationFrame(tick);
    };
    setElapsed(-COUNT_DELAY_MS);
    request.current = requestAnimationFrame(tick);
  }, [reduced]);

  useEffect(() => () => cancelAnimationFrame(request.current), []);
  return { elapsed, restart };
}

export function Process() {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(TALK);
  // Start once a fifth is on screen, so it also plays when the reader stops scrolling early.
  const inView = useInView(root, 0.2);
  const { playing, reduced, toggle } = usePlaying();
  // Time left on a step that was paused, so scrolling away and back resumes it instead of starting over.
  const paused = useRef<{ step: number; left: number } | null>(null);
  const { elapsed, restart } = useCountClock(reduced);
  const step = steps[current];

  const goTo = useCallback(
    (next: number) => {
      if (next === BUILD || (current < BUILD && next > BUILD)) restart();
      setCurrent(next);
    },
    [current, restart],
  );

  // The stage is drawn 600 wide and scaled to fit.
  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    const observer = new ResizeObserver(() => {
      if (stage.current)
        stage.current.style.transform = `scale(${element.clientWidth / STAGE_WIDTH})`;
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !inView) return;
    const saved = paused.current;
    const wait = saved?.step === current ? Math.max(saved.left, 600) : stepMs(current);
    const started = performance.now();
    const timer = setTimeout(() => goTo((current + 1) % steps.length), wait);
    return () => {
      clearTimeout(timer);
      paused.current = { step: current, left: wait - (performance.now() - started) };
    };
  }, [playing, inView, current, goTo]);

  return (
    <div id="proc" ref={root}>
      <div id="ptabs" role="group" aria-label="Project steps">
        {steps.map((item, i) => (
          <button
            key={item.tab}
            className={i < current ? "past" : undefined}
            aria-current={i === current ? "step" : undefined}
            onClick={() => {
              paused.current = null;
              goTo(i);
            }}
          >
            {item.tab}
          </button>
        ))}
      </div>
      <div className="pbody">
        <div className="ptext">
          <h3>{step.title}</h3>
          <p>{step.text}</p>
          <dl>
            <dt>What you get</dt>
            <dd>{step.result}</dd>
          </dl>
          <button id="pauto" onClick={toggle}>
            {playing ? "Pause" : "Play"}
          </button>
        </div>
        <div
          id="pst"
          ref={frame}
          role="img"
          aria-label="A seller’s questions turn into a page plan, then a finished, tested and live Sitebari dashboard"
        >
          <div id="pcv" ref={stage} data-s={current}>
            <div id="site">
              <div className="fr">
                <div className="ad">{step.address}</div>
              </div>
              {pieces.map((piece, i) => {
                const place = current === TALK ? piece.notePlace : piece.pagePlace;
                return (
                  <div
                    key={piece.plan}
                    className="el"
                    style={css({
                      "--k": i,
                      left: place.x,
                      top: place.y,
                      width: place.w,
                      height: place.h,
                      transform: `rotate(${place.turn ?? 0}deg)`,
                    })}
                  >
                    <div className="nt" style={{ background: piece.noteColor }}>
                      {piece.note}
                    </div>
                    <div className="wr">{piece.plan}</div>
                    <div className="ui">{piece.render(elapsed)}</div>
                    <i className="ck" style={{ position: "absolute" }} />
                  </div>
                );
              })}
            </div>
            <div className="phn">
              <PhoneScreen />
            </div>
            <DeployScene />
          </div>
        </div>
      </div>
    </div>
  );
}
