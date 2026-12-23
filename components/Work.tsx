import Image from "next/image";
import Link from "next/link";
import { featured } from "@/data/projects";
import { css } from "@/lib/css";

export function Work() {
  return (
    <section className="band" id="work">
      <div className="in">
        <h2>Real products, real businesses</h2>
        <p>What each one does, and who it helps.</p>
        <div className="deck">
          {featured.map((project, i) => (
            <article
              key={project.name}
              className="pj"
              style={css({ "--c": project.color, "--n": i })}
            >
              <div className="t">
                <h3>{project.name}</h3>
                <p>{project.text}</p>
                <dl>
                  {project.points.map((point) => (
                    <div key={point.title}>
                      <dt>{point.title}</dt>
                      <dd>{point.text}</dd>
                    </div>
                  ))}
                </dl>
                <a className="btn" href={project.url}>
                  Visit {new URL(project.url).host}
                </a>
              </div>
              <div className="pic">
                <Image
                  className="a"
                  src={project.image}
                  width={1800}
                  height={1140}
                  quality={90}
                  sizes="(max-width: 959px) 112vw, 870px"
                  alt={project.alt}
                />
                <div
                  className="z"
                  style={css({
                    "--i": `url(${project.image})`,
                    "--p": project.detail.position,
                    "--s": project.detail.size,
                    "--r": project.detail.ratio,
                    width: project.detail.width,
                  })}
                />
              </div>
            </article>
          ))}
        </div>
        <p style={{ fontSize: 14, color: "var(--mut)", marginTop: 28 }}>
          Product screens are illustrations with sample data, not screenshots.
        </p>
        <div className="all">
          <p>More apps, stores and websites I have worked on.</p>
          <Link className="btn" href="/projects">
            See all projects
          </Link>
        </div>
      </div>
    </section>
  );
}
