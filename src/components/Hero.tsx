import type { HeroData } from "@/lib/types";
import { AtButton, AtButtonGroup } from "./ui/Button";
import CmsImage from "./ui/CmsImage";
import GridBackground from "./ui/GridBackground";
import Odometer from "./ui/Odometer";
import Reveal from "./ui/Reveal";
import RevealText from "./ui/RevealText";
import { ArrowUpRight, Sparkle } from "./ui/icons";

export default function Hero({ data }: { data: HeroData }) {
  const headingLines = data.headingLines?.length ? data.headingLines : [];
  const primaryCta = {
    label: data.primaryCta?.label || "View projects",
    url: data.primaryCta?.url || "#projects",
  };
  const secondaryCta = {
    label: data.secondaryCta?.label || "About me",
    url: data.secondaryCta?.url || "#about",
  };

  return (
    <section className="hero" id="top">
      <GridBackground />
      <div className="container">
        <div className="hero__row">
          <div>
            {data.badgeText ? (
              <Reveal>
                <span className="hero__badge">
                  <span className="dot" aria-hidden="true" />
                  {data.badgeText}
                </span>
              </Reveal>
            ) : null}

            <Reveal delay={0.05}>
              <h1 className="h-display text-white">
                {headingLines.map((line, i) => (
                  <span key={line._key ?? i} style={{ display: "block" }}>
                    {line.highlight ? <span className="theme-primary">{line.text}</span> : line.text}
                  </span>
                ))}
              </h1>
            </Reveal>

            {data.roleLine ? (
              <Reveal delay={0.12}>
                <p className="hero__role">{data.roleLine}</p>
              </Reveal>
            ) : null}

            {data.intro ? (
              <Reveal delay={0.18}>
                <p className="hero__intro">{data.intro}</p>
              </Reveal>
            ) : null}

            <Reveal delay={0.24}>
              <div className="hero__actions">
                <AtButtonGroup label={primaryCta.label} href={primaryCta.url} />
                <a href={secondaryCta.url} className="hero__secondary">
                  {secondaryCta.label}
                  <ArrowUpRight />
                </a>
              </div>
            </Reveal>
          </div>

          {data.image ? (
            <Reveal delay={0.2} variant="scale" className="hero__photo">
              <span className="hero__sparkle" aria-hidden="true">
                <Sparkle size={44} />
              </span>
              <div className="ripple-image">
                <CmsImage
                  image={data.image}
                  alt={data.name ? `${data.name} portrait` : "Portrait"}
                  width={900}
                />
              </div>
              {data.imageCaption ? <span className="hero__caption">{data.imageCaption}</span> : null}
              {data.stat && data.stat.label ? (
                <div className="hero__stat">
                  <div className="hero__stat-value">
                    <Odometer count={data.stat.value ?? 0} suffix={data.stat.suffix ?? ""} />
                  </div>
                  <div className="hero__stat-label">{data.stat.label}</div>
                </div>
              ) : null}
            </Reveal>
          ) : null}
        </div>

        {data.tags?.length ? (
          <Reveal delay={0.3}>
            <div className="hero__tags">
              {data.tags.map((tag, i) => (
                <p key={`${tag}-${i}`}>[ {tag} ]</p>
              ))}
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
