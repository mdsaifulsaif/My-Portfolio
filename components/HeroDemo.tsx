"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { scenes, SCENE_SECONDS } from "@/data/scenes";
import { useInView, usePlaying } from "@/lib/hooks";

const TOTAL_SECONDS = scenes.length * SCENE_SECONDS;

type Frame = { scene: number; typed: number; lines: number[]; logs: number };

/** What the code panel shows when the video is at `time` seconds. */
function frameAt(time: number): Frame {
  const scene = Math.min(scenes.length - 1, Math.floor(time / SCENE_SECONDS));
  const seconds = time - scene * SCENE_SECONDS;
  const { code, highlights, typing = [0.15, 1.35] } = scenes[scene];
  const [from, to] = typing;
  const progress = Math.max(0, Math.min(1, (seconds - from) / (to - from)));
  const typed = Math.floor(progress * code.length);
  const done = highlights.filter((h) => h.at <= seconds);
  const lines = typed < code.length ? [] : (done.at(-1)?.lines ?? []);
  const logs = typed < code.length ? 0 : done.filter((h) => h.log).length;
  return { scene, typed, lines, logs };
}

const sameFrame = (a: Frame, b: Frame) =>
  a.scene === b.scene &&
  a.typed === b.typed &&
  a.logs === b.logs &&
  a.lines.join() === b.lines.join();

const TOKEN =
  /('[^']*')|\b(function|return|const|await|async|if)\b|(\b(?:create|reduce|book|emit|add|updateLimit|clear|notify|readMessage|findClient|isSpam|save|updateUnreadCount|find|sort|limit|populate)\b(?=\())/g;

function CodeLine({ text }: { text: string }) {
  const parts = [];
  let end = 0;
  for (const match of text.matchAll(TOKEN)) {
    if (match.index > end) parts.push(text.slice(end, match.index));
    const kind = match[1] ? "s" : match[2] ? "k" : "f";
    parts.push(
      <span key={match.index} className={kind}>
        {match[0]}
      </span>,
    );
    end = match.index + match[0].length;
  }
  parts.push(text.slice(end));
  return <>{parts}</>;
}

function CodePanel({ frame }: { frame: Frame }) {
  const { code, file, highlights } = scenes[frame.scene];
  const typing = frame.typed < code.length;
  const lines = code.split("\n");
  const logs = highlights.flatMap((h) => (h.log ? [h.log] : [])).slice(0, frame.logs);

  return (
    <div className="ed" aria-hidden="true">
      <div className="tb">
        <span className="fi">TS</span>
        {file}
        <em>{typing ? "typing…" : "TypeScript"}</em>
      </div>
      <pre>
        {lines.map((line, i) => {
          const start = lines.slice(0, i).reduce((sum, l) => sum + l.length + 1, 0);
          const left = frame.typed - start;
          const cursorHere = typing && left >= 0 && left <= line.length;
          return (
            <div key={i} className={frame.lines.includes(i) ? "hl" : undefined}>
              <CodeLine text={line.slice(0, Math.max(0, left))} />
              {cursorHere && <u> </u>}
            </div>
          );
        })}
      </pre>
      <div className="out">
        <div className="oh">Output</div>
        {logs.map((log) => (
          <div key={log} className="ol">
            {log}
          </div>
        ))}
        {logs.length === 0 && <div className="ol wait">waiting for the request…</div>}
      </div>
    </div>
  );
}

/** The video plays on the left; its clock decides which code shows on the right. */
export function HeroDemo() {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const bars = useRef<(HTMLElement | null)[]>([]);
  const inView = useInView(section, 0.15);
  const { playing, reduced, toggle } = usePlaying();
  const [frame, setFrame] = useState<Frame>(() => frameAt(0));
  const scene = scenes[frame.scene];

  const draw = useCallback((time: number) => {
    const next = frameAt(time);
    setFrame((current) => (sameFrame(current, next) ? current : next));
    bars.current.forEach((bar, i) => {
      const width =
        i < next.scene ? 1 : i > next.scene ? 0 : time / SCENE_SECONDS - next.scene;
      bar?.style.setProperty("--w", `${width * 100}%`);
    });
  }, []);

  // With reduced motion the video stays still, so start on a finished scene.
  useEffect(() => {
    if (reduced && video.current) video.current.currentTime = SCENE_SECONDS - 0.6;
  }, [reduced]);

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    if (!playing || !inView) {
      player.pause();
      return;
    }
    // Browsers may refuse autoplay; the poster and the buttons still work then.
    player.play().catch(() => {});
    let request = 0;
    const tick = () => {
      draw(player.currentTime % TOTAL_SECONDS);
      request = requestAnimationFrame(tick);
    };
    request = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(request);
  }, [playing, inView, draw]);

  const jumpTo = (index: number) => {
    const time = index * SCENE_SECONDS + (playing ? 0.05 : SCENE_SECONDS - 0.6);
    if (video.current) video.current.currentTime = time;
    draw(time);
  };

  return (
    <section id="demo" ref={section} aria-labelledby="demo-title">
      <div className="top">
        <div>
          <h2 id="demo-title">{scene.title}</h2>
          <p>{scene.text}</p>
        </div>
        <button id="play" onClick={toggle}>
          {playing ? "Pause" : "Play"}
        </button>
      </div>
      <div className="two">
        <video
          id="vid"
          ref={video}
          src="/demo.mp4"
          poster="/images/demo.jpg"
          width={1120}
          height={940}
          muted
          loop
          playsInline
          preload="auto"
          onSeeked={(e) => draw(e.currentTarget.currentTime % TOTAL_SECONDS)}
          aria-label="Silent video of five projects in use: Sitebari, MetaBari, SyncBari, Mailbari and DevSphere"
        />
        <CodePanel frame={frame} />
      </div>
      <div id="chap">
        {scenes.map((item, i) => (
          <button
            key={item.name}
            aria-label={`Show ${item.name}`}
            aria-current={i === frame.scene ? "step" : undefined}
            onClick={() => jumpTo(i)}
          >
            <i
              ref={(node) => {
                bars.current[i] = node;
              }}
            />
            <span>{item.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
