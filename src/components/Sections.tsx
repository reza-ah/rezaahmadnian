import type { Dictionary } from "@/lib/dictionary";
import type {
  Faq,
  Locale,
  LocalizedString,
  Service,
  Testimonial,
} from "@/lib/types";

import Reveal from "./Reveal";

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function SectionHead({
  title,
  count,
}: {
  title: string;
  count?: number;
}) {
  const words = title.trim().split(/\s+/);
  const last = words.length > 1 ? words.pop() : undefined;
  return (
    <div className="section-head">
      <div>
        <p className="section-eyebrow" aria-hidden="true">
          {title}
        </p>
        <h2 className="section-title" aria-label={title}>
          {words.join(" ")}
          {last && (
            <>
              {" "}
              <span className="tone">{last}</span>
            </>
          )}
        </h2>
      </div>
      {count !== undefined && (
        <span className="section-count">{pad(count)}</span>
      )}
    </div>
  );
}

export function ServicesSection({
  locale,
  dict,
  services,
  processSteps,
}: {
  locale: Locale;
  dict: Dictionary;
  services: Service[];
  processSteps: LocalizedString[];
}) {
  return (
    <section className="section band-white" id="services" aria-label={dict.services}>
      <div className="wrap">
        <SectionHead title={dict.services} count={services.length} />
        <Reveal>
          <div className="services">
            {services.map((service, index) => (
              <article key={service.id} className="service reveal">
                <span className="service-num">{pad(index + 1)}</span>
                <h3 className="service-title">{service.title[locale]}</h3>
                {service.description[locale] && (
                  <p className="service-text">
                    {service.description[locale]}
                  </p>
                )}
              </article>
            ))}
          </div>
        </Reveal>

        {processSteps.length > 0 && (
          <>
            <h3 className="subsection-title">{dict.process}</h3>
            <Reveal>
              <ol className="process">
                {processSteps.map((step, index) => (
                  <li key={index} className="process-step reveal">
                    <span className="process-num">{pad(index + 1)}</span>
                    <p>{step[locale] || step.fa || step.en}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </>
        )}
      </div>
    </section>
  );
}

export function TestimonialsSection({
  locale,
  dict,
  testimonials,
}: {
  locale: Locale;
  dict: Dictionary;
  testimonials: Testimonial[];
}) {
  if (testimonials.length === 0) return null;
  return (
    <section
      className="section testimonials band-sand"
      aria-label={dict.testimonials}
    >
      <div className="wrap">
        <SectionHead title={dict.testimonials} count={testimonials.length} />
        <Reveal>
          <div className="quotes">
            {testimonials.map((item) => (
              <figure key={item.id} className="quote reveal">
                <blockquote>{item.quote[locale] || item.quote.fa}</blockquote>
                <figcaption>
                  <span className="quote-author">{item.author}</span>
                  {item.role[locale] && (
                    <span className="quote-role">{item.role[locale]}</span>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FaqSection({
  locale,
  dict,
  faqs,
}: {
  locale: Locale;
  dict: Dictionary;
  faqs: Faq[];
}) {
  if (faqs.length === 0) return null;
  return (
    <section className="section faq" aria-label={dict.faq}>
      <div className="wrap">
        <SectionHead title={dict.faq} count={faqs.length} />
        <Reveal>
          <div className="faq-list">
            {faqs.map((item) => (
              <details key={item.id} className="faq-item reveal">
                <summary>{item.question[locale]}</summary>
                {item.answer[locale] && <p>{item.answer[locale]}</p>}
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
