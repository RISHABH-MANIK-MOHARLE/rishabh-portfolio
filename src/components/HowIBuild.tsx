import type { HowIBuildData } from "@/lib/types";
import { SectionLabel } from "./ui/Button";
import Marquee from "./ui/Marquee";
import Odometer from "./ui/Odometer";
import Reveal from "./ui/Reveal";
import RevealText from "./ui/RevealText";
import { CategoryIcon, DecoShapes, Sparkle } from "./ui/icons";

/**
 * "How I build" — big rounded panel on dark, with sticky stacked step
 * cards (pure CSS replacement of the template's GSAP pin/stack), and a
 * scrolling tools ticker below.
 */
export default function HowIBuild({ data }: { data: HowIBuildData }) {
  const steps = data.steps?.length ? data.steps : [];
  const ticker = data.tickerItems?.length ? data.tickerItems : [];
  if (!steps.length && !ticker.length) return null;

  return (
    <section className="section method" id="how-i-build">
      <div className="method__panel">
        <div className="method__row">
          <div>
            {data.label ? <SectionLabel>{data.label}</SectionLabel> : null}
            {data.heading ? (
              <RevealText as="h2" className="h-section">
                {data.heading}
              </RevealText>
            ) : null}
            {data.intro ? <p className="method__intro">{data.intro}</p> : null}
            {data.processNote ? <span className="method__note">{data.processNote}</span> : null}
            <div className="method__deco" aria-hidden="true">
              <DecoShapes width={113} />
            </div>
          </div>

          {steps.length ? (
            <div className="steps-stack">
              {steps.map((step, i) => (
                <div className="step-card" key={step._key ?? i}>
                  <div className="step-card__icon" aria-hidden="true">
                    <CategoryIcon name={step.icon} size={26} />
                  </div>
                  <div>
                    <div className="step-card__number">
                      STEP {String(i + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
                    </div>
                    <h3 className="step-card__title">{step.title}</h3>
                    {step.description ? <p className="step-card__desc">{step.description}</p> : null}
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      {ticker.length ? (
        <div className="ticker-strip" style={{ marginTop: "clamp(20px, 3vw, 40px)" }}>
          <Marquee duration={Math.max(24, ticker.length * 4)}>
            {ticker.map((item, i) => (
              <span className="ticker-strip__item" key={`${item}-${i}`}>
                <span className="certificates__title">{item}</span>
                <span className="ticker-strip__sparkle" aria-hidden="true">
                  <Sparkle size={26} />
                </span>
              </span>
            ))}
          </Marquee>
        </div>
      ) : null}
    </section>
  );
}
