import { useRef } from 'react';
import { siteContent } from '../data/siteContent';

type AboutViewProps = {
  panelRef: (node: HTMLElement | null) => void;
};

export function AboutView({ panelRef }: AboutViewProps) {
  const { about, hero } = siteContent;
  const detailsRef = useRef<HTMLElement>(null);

  return (
    <section ref={panelRef} className="view-panel about-panel" data-view="about" aria-label="About">
      <div className="about-hero">
        <div className="content">
          <div className="intro">
            <p className="intro-line">
              {hero.prefix} <strong>{hero.name}</strong>{hero.suffix}
            </p>
            <p className="intro-line intro-line-subtitle">{hero.subtitle}</p>
            <div className="intro-actions">
              <a
                className="cv-link"
                href={siteContent.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View CV (PDF, opens in a new tab)"
              >
                View CV <span aria-hidden="true">↗</span>
              </a>
              <button
                type="button"
                className="about-more"
                onClick={() => {
                  detailsRef.current?.focus({ preventScroll: true });
                  detailsRef.current?.scrollIntoView({
                    block: 'start',
                    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
                  });
                }}
              >
                More about me <span aria-hidden="true">↓</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <section ref={detailsRef} tabIndex={-1} className="about-details" aria-label="Personal information and skills">
        <div className="about-inner">
          <p className="section-kicker">{about.kicker}</p>
          <p className="about-lead">{about.headline}</p>
          <div className="about-grid">
            <p className="about-copy">{about.intro}</p>
            <div className="info-groups">
              <InfoGroup title="Skills" items={about.skills} />
              <InfoGroup title="Programming Languages" items={about.languages} />
              <InfoGroup title="Technologies / Tools" items={about.technologies} />
              <InfoGroup title="Areas" items={about.areas} />
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}

type InfoGroupProps = {
  title: string;
  items: string[];
};

function InfoGroup({ title, items }: InfoGroupProps) {
  return (
    <div className="info-group">
      <h2>{title}</h2>
      <ul className="tag-list" aria-label={title}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
