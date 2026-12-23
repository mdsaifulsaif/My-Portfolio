import { faq } from "@/data/faq";

export function Faq() {
  return (
    <section className="band" id="faq" style={{ background: "var(--soft)" }}>
      <div className="in split">
        <h2>Before you ask</h2>
        <div>
          {faq.map((item, i) => (
            <details key={item.question} open={i === 0}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
