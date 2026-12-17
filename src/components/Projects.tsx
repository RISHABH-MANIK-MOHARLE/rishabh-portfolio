import type { ProjectItem, ProjectsSectionData } from "@/lib/types";
import { AtButtonGroup, SectionLabel } from "./ui/Button";
import CmsImage from "./ui/CmsImage";
import Reveal from "./ui/Reveal";
import RevealText from "./ui/RevealText";
import { PlusIcon } from "./ui/icons";

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const tag = project.tags?.[0];
  const href = project.liveUrl || project.sourceUrl;

  return (
    <Reveal delay={(index % 2) * 0.1} as="article" className="project-card">
      <a
        href={href || "#projects"}
        className="project-card__thumb"
        {...(href ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        <CmsImage
          image={project.image}
          alt={project.alt || project.title}
          width={1100}
        />
        <span className="project-card__overlay">
          {tag ? <span className="project-card__tag">{tag}</span> : null}
          {project.headline ? <span className="project-card__headline">{project.headline}</span> : null}
          {project.description ? <p className="project-card__desc">{project.description}</p> : null}
        </span>
        {project.featured ? <span className="project-card__featured">Featured</span> : null}
      </a>
      <div className="project-card__meta">
        <h3 className="project-card__title">
          <a href={href || "#projects"} className="common-underline">
            {project.title}
          </a>
        </h3>
        {href ? (
          <a
            href={href}
            className="project-card__links"
            {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
          >
            View project <PlusIcon />
          </a>
        ) : null}
      </div>
    </Reveal>
  );
}

export default function Projects({ data }: { data: ProjectsSectionData }) {
  const projects = data.projects?.length ? data.projects : [];
  if (!projects.length) return null;

  return (
    <section className="section bg-light projects" id="projects">
      <div className="container">
        <div className="section-head">
          <div className="section-head__text">
            {data.label ? <SectionLabel>{data.label}</SectionLabel> : null}
            {data.heading ? (
              <RevealText as="h2" className="h-section">
                {data.heading}
              </RevealText>
            ) : null}
            {data.description ? <p className="section-head__desc">{data.description}</p> : null}
          </div>
          <Reveal delay={0.15}>
            <AtButtonGroup label="See more" href="#contact" />
          </Reveal>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <ProjectCard key={project._key ?? i} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
