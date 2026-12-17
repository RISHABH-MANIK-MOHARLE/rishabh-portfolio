"use client";

import { useState } from "react";
import type { FaqSectionData } from "@/lib/types";
import { SectionLabel } from "./ui/Button";
import Reveal from "./ui/Reveal";
import RevealText from "./ui/RevealText";
import { PlusIcon } from "./ui/icons";

/** Numbered accordion FAQ (Q.01, Q.02, …) — first item open by default. */
export default function Faq({ data }: { data: FaqSectionData }) {
  const items = data.items?.length ? data.items : [];
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!items.length) return null;

  return (
    <section className="section bg-light faq" id="faq">
      <div className="container">
        <div className="section-head" style={{ justifyContent: "center", textAlign: "center" }}>
          <div className="section-head__text" style={{ alignItems: "center" }}>
            {data.label ? <SectionLabel>{data.label}</SectionLabel> : null}
            {data.heading ? (
              <RevealText as="h2" className="h-section">
                {data.heading}
              </RevealText>
            ) : null}
          </div>
        </div>

        <div className="faq-list">
          {items.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <Reveal key={item._key ?? i} delay={i * 0.06} as="article" className={`faq-item${isOpen ? " is-open" : ""}`}>
                <button
                  type="button"
                  className="faq-item__question"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                >
                  <span className="faq-item__num">Q.{String(i + 1).padStart(2, "0")}</span>
                  <span className="faq-item__title">{item.question}</span>
                  <span className="faq-item__icon" aria-hidden="true">
                    <PlusIcon />
                  </span>
                </button>
                <div className="faq-item__answer">
                  <div className="faq-item__answer-inner">
                    {item.answer ? <p>{item.answer}</p> : null}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {data.footnote ? (
          <Reveal>
            <p className="faq-footnote">{data.footnote}</p>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
