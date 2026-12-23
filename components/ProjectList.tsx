"use client";

import Image from "next/image";
import { useState } from "react";
import { projects, type Project, type ProjectKind } from "@/data/projects";
import { css } from "@/lib/css";

type Filter = "All" | ProjectKind;

const filters: Filter[] = ["All", ...new Set(projects.map((p) => p.kind))];
const matching = (filter: Filter) =>
  filter === "All" ? projects : projects.filter((p) => p.kind === filter);

function Picture({ name, picture }: Pick<Project, "name" | "picture">) {
  if (!picture) return <b>{name}</b>;
  if (picture.type === "logo")
    return <Image className="mk" src={picture.src} alt="" width={96} height={96} />;
  return (
    <Image
      className="sh"
      src={picture.src}
      alt=""
      width={1800}
      height={1140}
      quality={90}
      sizes="(max-width: 600px) 120vw, 520px"
      style={{ height: "auto" }}
    />
  );
}

export function ProjectList() {
  const [filter, setFilter] = useState<Filter>("All");

  return (
    <>
      <div className="fil" role="group" aria-label="Filter projects">
        {filters.map((item) => (
          <button
            key={item}
            aria-pressed={item === filter}
            onClick={() => setFilter(item)}
          >
            {item} ({matching(item).length})
          </button>
        ))}
      </div>
      <ul id="plist">
        {matching(filter).map((project) => (
          <li key={project.name}>
            <div className="th" style={css({ "--c": project.color })}>
              <Picture name={project.name} picture={project.picture} />
            </div>
            <div className="pi">
              <h2>{project.name}</h2>
              <small>{project.kind}</small>
              <p>{project.text}</p>
              {project.url ? (
                <a href={project.url}>Visit {new URL(project.url).host}</a>
              ) : (
                project.note && <i>{project.note}</i>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
