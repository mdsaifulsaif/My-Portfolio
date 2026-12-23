"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { SparkIcon } from "@/components/icons";
import { answers, fallback, greeting, suggestions } from "@/data/answers";
import { useTypewriter } from "@/lib/hooks";

type Reply = Omit<(typeof answers)[number], "match">;
type Message =
  | { id: number; from: "visitor"; text: string }
  | { id: number; from: "site"; reply: Reply };

const findReply = (question: string): Reply =>
  answers.find((answer) => answer.match.test(question)) ?? fallback;

function TypedReply(props: { reply: Reply; onDone: () => void; onLeave: () => void }) {
  const { shown, done } = useTypewriter(props.reply.text, props.onDone);
  return (
    <p>
      {shown}
      {done && (
        <>
          <br />
          <Link href={props.reply.href} onClick={props.onLeave}>
            {props.reply.label}
          </Link>
        </>
      )}
    </p>
  );
}

/** Quick answers matched by keyword. Edit them in data/answers.ts. */
export function AskWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const opener = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);

  const scrollDown = useCallback(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, []);

  useEffect(scrollDown, [messages, scrollDown]);
  useEffect(() => {
    if (open) input.current?.focus({ preventScroll: true });
  }, [open]);

  const close = () => {
    setOpen(false);
    opener.current?.focus();
  };

  const ask = (question: string) =>
    setMessages((list) => [
      ...list,
      { id: list.length, from: "visitor", text: question },
      { id: list.length + 1, from: "site", reply: findReply(question) },
    ]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const question = input.current?.value.trim();
    if (!question) return;
    event.currentTarget.reset();
    ask(question);
  };

  return (
    <>
      <button
        id="asko"
        ref={opener}
        aria-expanded={open}
        aria-controls="askp"
        onClick={() => (open ? close() : setOpen(true))}
      >
        <SparkIcon />
        <span>Ask about my work</span>
      </button>
      <div
        id="askp"
        role="dialog"
        aria-label="Ask about my work"
        hidden={!open}
        onKeyDown={(e) => e.key === "Escape" && close()}
      >
        <div className="ah">
          <Image src="/images/saiful.webp" alt="" width={88} height={108} />
          <div>
            <b>Ask about my work</b>
            <span>Quick answers from this portfolio</span>
          </div>
          <button aria-label="Close" onClick={close}>
            ×
          </button>
        </div>
        <div id="alog" ref={log} aria-live="polite">
          <p>{greeting}</p>
          {messages.map((message) =>
            message.from === "visitor" ? (
              <p key={message.id} className="me">
                {message.text}
              </p>
            ) : (
              <TypedReply
                key={message.id}
                reply={message.reply}
                onDone={scrollDown}
                onLeave={() => setOpen(false)}
              />
            ),
          )}
        </div>
        <div id="asug">
          {suggestions.map((text) => (
            <button key={text} type="button" onClick={() => ask(text)}>
              {text}
            </button>
          ))}
        </div>
        <form id="afm" onSubmit={submit}>
          <input
            ref={input}
            autoComplete="off"
            maxLength={200}
            aria-label="Your question"
            placeholder="Type a question"
          />
          <button>Ask</button>
        </form>
      </div>
    </>
  );
}
