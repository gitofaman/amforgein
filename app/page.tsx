import { CERTIFICATIONS, LOGO_VARIANT, NAV, PRODUCTS, SITE, SPECS, STATS, STEPS, TBC } from "./content";
import { Lockup } from "./components/Logo";
import { Drawing } from "./components/Drawings";
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from "./components/Icons";
import { RfqForm } from "./components/RfqForm";
import { MobileBar } from "./components/MobileBar";
import { MobileMenu } from "./components/MobileMenu";
import { reveal } from "./reveal";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  email: SITE.email,
  telephone: "+91-98200-39662",
  description: SITE.description,
  address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressRegion: "Maharashtra", addressCountry: "IN" },
};

export default function Home() {
  return (
    <>
      <a className="skip" href="#quote">
        Skip to the quote form
      </a>

      <header className="site-header">
        <div className="wrap site-header__in">
          <a href="#top" className="brand" aria-label="Amforge India, back to top">
            <Lockup variant={LOGO_VARIANT} className="lockup--light" />
          </a>
          <nav aria-label="Main" className="site-nav">
            {NAV.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="site-header__cta">
            <a href={SITE.phoneHref} className="site-header__phone">
              <PhoneIcon className="btn__icon" />
              <span className="hide-sm">{SITE.phoneDisplay}</span>
              <span className="sr-only show-sm">Call {SITE.phoneDisplay}</span>
            </a>
            <a href="#quote" className="btn btn--ink btn--sm hide-sm">
              Request a quote
            </a>
          </div>
          <MobileMenu />
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap hero__grid">
            <div className="hero__copy">
              <p className="kicker" {...reveal(0)}>Mumbai, India</p>
              <h1 {...reveal(1)}>
                Steel Forgings &amp; <span className="nowrap">CNC-Machined</span> Components
              </h1>
              <p className="hero__lead" {...reveal(2)}>
                Made to your drawings. Available as-forged, rough-machined or finish-machined to suit your production
                requirements.
              </p>
              <div className="btn-row" {...reveal(3)}>
                <a className="btn btn--lime btn--lg" href="#quote">
                  Request a quote
                  <ArrowIcon className="btn__icon" />
                </a>
                <a className="btn btn--ghost btn--lg" href={SITE.whatsappHref} target="_blank" rel="noopener">
                  <WhatsAppIcon className="btn__icon" />
                  WhatsApp us
                </a>
              </div>
              <p className="hero__alt" {...reveal(4)}>
                Prefer email? <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </p>
            </div>

            <ul className="stats" aria-label="Key figures">
              {STATS.map((s, i) => (
                <li key={s.label} className="stat" {...reveal(3 + i)}>
                  <span className="stat__value">
                    {s.value}
                    {s.unit ? <span className="stat__unit"> {s.unit}</span> : null}
                  </span>
                  <span className="stat__label">
                    {s.short ? (
                      <>
                        <span className="hide-sm">{s.label}</span>
                        <span className="show-sm">{s.short}</span>
                      </>
                    ) : (
                      s.label
                    )}
                  </span>
                </li>
              ))}
            </ul>

            <figure className="sheet sheet--dark hero__sheet" {...reveal(2, "fade")}>
              <figcaption className="sheet__bar">
                <span>FIG. 00</span>
                <span>Weld-neck flange</span>
              </figcaption>
              <div className="sheet__draw">
                <Drawing kind="flange" uid="hero" />
              </div>
              <dl className="sheet__block">
                <div>
                  <dt>Made to</dt>
                  <dd>Your drawing</dd>
                </div>
                <div>
                  <dt>Material</dt>
                  <dd>Your grade</dd>
                </div>
                <div>
                  <dt>Supply</dt>
                  <dd>Forged · Rough · Finish</dd>
                </div>
                <div>
                  <dt>Forge shop</dt>
                  <dd>{SITE.works}</dd>
                </div>
              </dl>
            </figure>
          </div>
        </section>

        <section className="section section--sheet" id="products" aria-labelledby="products-h">
          <div className="wrap">
            <header className="sec-head" {...reveal()}>
              <p className="kicker kicker--ink">01 · Products</p>
              <h2 id="products-h">What we make</h2>
              <p className="lead">
                Forgings and machined parts for oilfield equipment, industrial piping and other drawing-based
                applications.
              </p>
            </header>
            <div className="grid-sheet products">
              {PRODUCTS.map((p, i) => (
                <article key={p.fig} className="product" {...reveal(i)}>
                  <p className="product__fig">
                    <span>FIG. {p.fig}</span>
                    <span>{p.drawingName}</span>
                  </p>
                  <div className="product__draw">
                    <Drawing kind={p.drawing} uid={`p${p.fig}`} />
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </article>
              ))}
            </div>
            <p className="fine" {...reveal()}>Drawings show generic shapes for illustration. Customer drawings are never shown.</p>
          </div>
        </section>

        <section className="section section--band" id="capabilities" aria-labelledby="cap-h">
          <div className="wrap split">
            <header className="sec-head" {...reveal()}>
              <p className="kicker kicker--ink">02 · Capabilities</p>
              <h2 id="cap-h">Manufacturing &amp; quality</h2>
              <p className="lead">
                We review each drawing for material grade, geometry, order quantity and the required supply condition.
              </p>
              <a className="btn btn--ink" href="#quote">
                Send a drawing for review
                <ArrowIcon className="btn__icon" />
              </a>
            </header>
            <dl className="spec">
              {SPECS.map((s, i) => (
                <div key={s.label} className="spec__row" {...reveal(Math.min(i, 4))}>
                  <dt>{s.label}</dt>
                  <dd>{s.value === TBC ? <span className="tbc">To confirm</span> : s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section" id="quality" aria-labelledby="steps-h">
          <div className="wrap">
            <header className="sec-head" {...reveal()}>
              <p className="kicker kicker--ink">03 · How it works</p>
              <h2 id="steps-h">From your drawing to a finished part</h2>
            </header>
            <ol className="steps">
              {STEPS.map((s, i) => (
                <li key={s.n} className="step" {...reveal(i)}>
                  <span className="step__n">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>

            <div className="certs" {...reveal()}>
              <p className="kicker kicker--ink">04 · Certifications</p>
              <ul className="certs__list">
                {CERTIFICATIONS.length
                  ? CERTIFICATIONS.map((c) => (
                      <li key={c} className="cert">
                        {c}
                      </li>
                    ))
                  : [1, 2, 3].map((i) => (
                      <li key={i} className="cert tbc">
                        Certification {i} · to confirm
                      </li>
                    ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section section--dark rfq" id="rfq" aria-labelledby="rfq-h">
          <div className="wrap rfq__grid">
            <div className="rfq__intro" {...reveal()}>
              <p className="kicker">Sales enquiries</p>
              <h2 id="rfq-h">Request a quote</h2>
              <p>Send your drawing and the basics. You get an RFQ number straight away and a copy by email.</p>
              <dl className="contact-list">
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                  </dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>
                    <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
                  </dd>
                </div>
                <div>
                  <dt>WhatsApp</dt>
                  <dd>
                    <a href={SITE.whatsappHref} target="_blank" rel="noopener">
                      {SITE.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Forge shop</dt>
                  <dd>{SITE.works}</dd>
                </div>
              </dl>
            </div>
            {/* "Request a quote" buttons land here: on phones the form sits below the contact details */}
            <div id="quote" {...reveal(1)}>
              <RfqForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap site-footer__in">
          <Lockup variant={LOGO_VARIANT} className="lockup--light" />
          <p>Steel forgings and CNC-machined parts, made to your drawing.</p>
          <p>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a> · <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
          </p>
          <p className="fine">
            {SITE.city} · Forge shop: {SITE.works} · © 2026 Amforge India
          </p>
        </div>
      </footer>

      <MobileBar />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
