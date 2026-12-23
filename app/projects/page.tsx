import type { Metadata } from "next";
import Link from "next/link";
import { ProjectList } from "@/components/ProjectList";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "All projects",
  description: "Apps, stores and websites Md. Saiful has worked on.",
};

export default function ProjectsPage() {
  return (
    <main id="projects-view">
      <div className="in">
        <nav aria-label="Projects page">
          <b>{site.name}</b>
          <Link href="/#work">Back to home</Link>
        </nav>
        <h1>All projects</h1>
        <p>Apps, stores and websites I have worked on.</p>
        <ProjectList />
        <p className="note" style={{ fontSize: 14 }}>
          Product screens are illustrations with sample data, not screenshots.
        </p>
      </div>
    </main>
  );
}
