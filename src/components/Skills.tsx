import type { SkillsSectionData } from "@/lib/types";
import { SectionLabel } from "./ui/Button";
import GridBackground from "./ui/GridBackground";
import Reveal from "./ui/Reveal";
import RevealText from "./ui/RevealText";
import { CategoryIcon } from "./ui/icons";

/** "What I work with" — spec-sheet grid of skill category cards on dark. */
export default function Skills({ data }: { data: SkillsSectionData }) {
  const categories = data.categories?.length ? data.categories : [];
  if (!categories.length) return null;

  return (
    <section className="section bg-dark skills" id="skills">
      <GridBackground />
      <div className="container">
        <div className="section-head">
          <div className="section-head__text">
            {data.label ? <SectionLabel onDark>{data.label}</SectionLabel> : null}
            {data.heading ? (
              <RevealText as="h2" className="h-section text-white">
                {data.heading}
              </RevealText>
            ) : null}
            {data.description ? <p className="section-head__desc" style={{ color: "var(--neutral-300)" }}>{data.description}</p> : null}
          </div>
          {data.specNote ? <span className="spec-note">{data.specNote}</span> : null}
        </div>

        <div className="skills-grid">
          {categories.map((category, i) => (
            <Reveal key={category._key ?? i} delay={(i % 3) * 0.08} as="article" className="skill-card">
              <div className="skill-card__icon" aria-hidden="true">
                <CategoryIcon name={category.icon} size={26} />
              </div>
              <h3 className="skill-card__title">{category.title}</h3>
              {category.skills?.length ? (
                <div className="skill-card__pills">
                  {category.skills.map((skill, j) => (
                    <span className="skill-pill" key={`${skill}-${j}`}>
                      {skill}
                    </span>
                  ))}
                </div>
              ) : null}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
