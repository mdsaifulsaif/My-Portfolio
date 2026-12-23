import { CopyEmail } from "@/components/CopyEmail";
import { site } from "@/data/site";

export function Contact() {
  return (
    <section className="band" id="contact">
      <div className="in">
        <h2>Tell me what you want to build</h2>
        <p style={{ marginTop: 18, fontSize: 18 }}>
          Send a few lines about the project, any design you have, and when you need it.
        </p>
        <div className="mail">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <CopyEmail email={site.email} />
        </div>
      </div>
    </section>
  );
}
