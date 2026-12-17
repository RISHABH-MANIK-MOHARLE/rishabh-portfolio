import { PortableText } from "@portabletext/react";
import type { AboutData } from "@/lib/types";
import { AtButton, SectionLabel } from "./ui/Button";
import CmsImage from "./ui/CmsImage";
import Marquee from "./ui/Marquee";
import Odometer from "./ui/Odometer";
import Reveal from "./ui/Reveal";
import RevealText from "./ui/RevealText";
import { PlusCircle, QuoteIcon, Sparkle } from "./ui/icons";

/**
 * About — images + bio + highlight bullets + optional recommendation
 * quote, plus an optional dark scrolling stats strip.
 */
export default function About({ data }: { data: AboutData }) {
  const hasContent =
    data.bio?.length || data.highlights?.length || data.quoteText || data.stats?.length;

  if (!hasContent) return null;

  return (
    <>
      <section className="section bg-light about" id="about">
        <div className="container">
          <div className="about__row">
            {data.image || data.secondaryImage ? (
              <div>
                {data.image ? (
                  <div className="about__img-main">
                    <div className="ripple-image">
                      <CmsImage
                        image={data.image}
                        alt={data.imageCaption || "About"}
                        width={1000}
                      />
                    </div>
                    {data.imageCaption ? <p className="about__img-caption">{data.imageCaption}</p> : null}
                  </div>
                ) : null}
                {data.secondaryImage ? (
                  <div className="ripple-image about__img-secondary">
                    <CmsImage image={data.secondaryImage} alt="" width={520} />
                  </div>
                ) : null}
              </div>
            ) : null}

            <div>
              {data.label ? <SectionLabel>{data.label}</SectionLabel> : null}
              {data.heading ? (
                <RevealText as="h2" className="h-section">
                  {data.heading}
                </RevealText>
              ) : null}

              {data.bio?.length ? (
                <div className="about__bio">
                  <PortableText value={data.bio} />
                </div>
              ) : null}

              {data.highlights?.length ? (
                <div className="about__highlights">
                  {data.highlights.map((highlight, i) => (
                    <div className="about__highlight" key={`${highlight}-${i}`}>
                      <PlusCircle />
                      {highlight}
                    </div>
                  ))}
                </div>
              ) : null}

              {data.cta?.label && data.cta.url ? (
                <Reveal>
                  <AtButton label={data.cta.label} href={data.cta.url} variant="dark" />
                </Reveal>
              ) : null}
            </div>
          </div>

          {data.quoteText ? (
            <Reveal as="blockquote" className="about__quote">
              <span className="about__quote-icon" aria-hidden="true">
                <QuoteIcon />
              </span>
              <div>
                <p className="about__quote-text">{data.quoteText}</p>
                <div className="about__quote-author">
                  <CmsImage
                    image={data.quoteAuthorImage}
                    alt={data.quoteAuthor || "Author"}
                    width={120}
                  />
                  <div>
                    <div className="about__quote-name">{data.quoteAuthor}</div>
                    {data.quoteAuthorRole ? <div className="about__quote-role">{data.quoteAuthorRole}</div> : null}
                  </div>
                </div>
              </div>
            </Reveal>
          ) : null}
        </div>
      </section>

      {data.stats?.length ? (
        <div className="ticker-strip stats-strip" aria-label="Stats">
          <Marquee duration={Math.max(26, data.stats.length * 6)}>
            {data.stats.map((stat, i) => (
              <span className="ticker-strip__item" key={stat._key ?? i}>
                <span className="stat-strip__value text-white">
                  <Odometer count={stat.value} prefix={stat.prefix ?? ""} suffix={stat.suffix ?? ""} />
                </span>
                <span className="certificates__meta text-white">{stat.label}</span>
                <span className="ticker-strip__sparkle" aria-hidden="true">
                  <Sparkle size={24} />
                </span>
              </span>
            ))}
          </Marquee>
        </div>
      ) : null}
    </>
  );
}
