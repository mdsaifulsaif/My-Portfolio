"use client";

import { useEffect, useState } from "react";

const LABEL = "Copy email";

export function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState(LABEL);

  useEffect(() => {
    if (label === LABEL) return;
    const timer = setTimeout(() => setLabel(LABEL), 2000);
    return () => clearTimeout(timer);
  }, [label]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Email copied");
    } catch {
      setLabel("Select the address to copy");
    }
  };

  return (
    <button className="btn" onClick={copy}>
      {label}
    </button>
  );
}
