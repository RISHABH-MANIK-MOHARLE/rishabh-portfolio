import type { CertificatesData } from "@/lib/types";
import Marquee from "./ui/Marquee";
import { Sparkle } from "./ui/icons";

/**
 * "Headline" section — a dark, endlessly scrolling strip listing every
 * certificate (title · issuer · year), each linking to its credential.
 */
export default function Certificates({ data }: { data: CertificatesData }) {
  const items = data.items?.length ? data.items : [];

  if (!items.length) return null;

  const formatItem = (item: (typeof items)[number]) =>
    [item.title, item.issuer, item.year].filter(Boolean).join(" · ");

  return (
    <section className="certificates section-sm" aria-label="Certificates">
      {data.sectionLabel ? <div className="certificates__label">{data.sectionLabel}</div> : null}
      <div className="ticker-strip">
        <Marquee duration={Math.max(24, items.length * 5)}>
          {items.map((item, i) => (
            <span className="ticker-strip__item" key={item._key ?? i}>
              {item.credentialUrl ? (
                <a
                  href={item.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="certificates__title common-underline"
                  title="View credential"
                >
                  {formatItem(item)}
                </a>
              ) : (
                <span className="certificates__title">{formatItem(item)}</span>
              )}
              <span className="ticker-strip__sparkle" aria-hidden="true">
                <Sparkle size={30} />
              </span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
