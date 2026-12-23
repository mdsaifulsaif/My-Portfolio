import Image from "next/image";
import { Process } from "@/components/process/Process";
import { jobs } from "@/data/jobs";
import { css } from "@/lib/css";

export function Experience() {
  return (
    <section className="band" id="experience">
      <div className="in">
        <h2>How I became a developer</h2>
        <ol className="steps" reversed>
          <li className="now" style={css({ "--u": jobs.length })}>
            <span className="lg ph0">
              <Image src="/images/saiful.webp" alt="" width={120} height={147} />
            </span>
            <h3>Freelance full stack developer</h3>
            <b>Now, open for projects</b>
            <p>
              Web apps, online stores, dashboards and Meta API work for clients anywhere.
            </p>
            <a className="btn" href="#contact">
              Contact me
            </a>
          </li>
          {jobs.map((job, i) => (
            <li key={job.company} style={css({ "--u": jobs.length - 1 - i })}>
              <span className={job.wide ? "lg full" : "lg"}>
                <Image src={job.logo} alt="" width={60} height={60} unoptimized />
              </span>
              <h3>{job.role}</h3>
              <b>
                <a href={job.url}>{job.company}</a>
              </b>
              <p>{job.text}</p>
              {job.dates && <time>{job.dates}</time>}
            </li>
          ))}
        </ol>
        <h2 style={{ marginTop: "clamp(64px, 8vw, 112px)" }}>
          From your idea to a live site
        </h2>
        <Process />
        <p className="note" style={{ color: "var(--mut)" }}>
          Example based on Sitebari, redrawn with sample data.
        </p>
      </div>
    </section>
  );
}
