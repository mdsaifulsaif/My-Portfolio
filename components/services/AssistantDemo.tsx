"use client";

import { useState } from "react";
import { useTypewriter } from "@/lib/hooks";
import { Chips } from "./Chips";

const chats = [
  {
    chip: "Order",
    question: "Where is my order?",
    answer: "Order #2041 is on its way. It should arrive on Friday.",
  },
  {
    chip: "Returns",
    question: "Can I return a jacket?",
    answer: "Yes, within 14 days if it is unworn. I can start the return for you.",
  },
  {
    chip: "Person",
    question: "I want to talk to someone",
    answer: "Of course. I have passed this chat to Maya from the support team.",
  },
];

function Reply({ text }: { text: string }) {
  const { shown } = useTypewriter(text);
  return <p className="an">{shown}</p>;
}

export function AssistantDemo() {
  const [selected, setSelected] = useState(0);
  const chat = chats[selected];

  return (
    <div className="bot">
      <p className="q">{chat.question}</p>
      <Reply key={chat.chip} text={chat.answer} />
      <Chips
        label="Sample questions"
        options={chats.map((c) => c.chip)}
        selected={selected}
        onSelect={setSelected}
      />
    </div>
  );
}
