import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardCheck, Scale, ScrollText, Sprout, Users, Waves } from 'lucide-react';

const chain = [
  {
    title: 'Collection fails',
    text: 'Lagos generates about 13,000 tonnes of solid waste every day, and only 30–70% is formally collected.',
    source: 'World Bank, 2024',
  },
  {
    title: 'Waste is dumped informally',
    text: 'Waste that is not collected often ends up in canals, drains and the ocean instead of designated dumpsites.',
    source: 'World Bank, 2024 (citing UNIDO, 2021)',
  },
  {
    title: 'Drains clog',
    text: 'Drains frequently become clogged with plastic waste — the same channels stormwater needs to drain away.',
    source: 'World Bank, 2024',
  },
  {
    title: 'Rain becomes a flood',
    text: 'Blocked drainage turns ordinary rainfall into flooding. In 2022, floods displaced 2.4 million people across Nigeria.',
    source: 'World Bank, 2024',
  },
];

const costs = [
  {
    icon: Waves,
    title: 'US$6.7bn',
    subtitle: 'Economic losses, 2022 floods',
    text: 'Equivalent to 1.6% of GDP, with roads, irrigation, water supply, sanitation and electricity damaged.',
    color: '#1565C0',
    bg: '#E3F2FD',
  },
  {
    icon: Users,
    title: '2.4m displaced',
    subtitle: 'Between 4.4 and 4.9m people affected',
    text: 'Over 700 people died, 82,000 houses were damaged, and one million hectares of farmland were devastated.',
    color: '#C62828',
    bg: '#FFEBEE',
  },
  {
    icon: Sprout,
    title: '1m hectares',
    subtitle: 'Farmland lost in 2022',
    text: 'The 2024 floods killed more than 200 people and affected one million more, with 30 states hit.',
    color: '#2E7D32',
    bg: '#E8F5E9',
  },
];

const measurement = [
  {
    icon: Scale,
    title: 'Agent-verified weight',
    text: 'Every completed pickup records the weight confirmed on a digital scale — the same number that sets the payout.',
  },
  {
    icon: ClipboardCheck,
    title: 'Tracked pickup lifecycle',
    text: 'Collections move through defined statuses. Only completed pickups would ever count toward reported tonnage.',
  },
  {
    icon: ScrollText,
    title: 'Double-entry ledger',
    text: 'Money movements post to an auditable ledger, so recovered tonnage and payouts can be reconciled together.',
  },
];

const sources = [
  {
    body: (
      <>
        World Bank (June 2024).{' '}
        <strong>Improving Solid Waste and Plastics Management in Lagos State: A Way Forward.</strong>{' '}
        Waste generation, formal collection rates, and drainage-related flooding.
      </>
    ),
  },
  {
    body: (
      <>
        World Bank (2024).{' '}
        <strong>Barriers and Solutions for Sustainable Household Waste Management in Lagos,
        Nigeria.</strong>{' '}
        Household disposal behaviour, canals and drains, citing UNIDO (2021).
      </>
    ),
  },
  {
    body: (
      <>
        World Bank (2024).{' '}
        <strong>Assessment of Flood and Drought Risk Management in Nigeria Through the EPIC
        Response Framework.</strong>{' '}
        Flood impacts and economic losses for 2022 and 2024.
      </>
    ),
  },
  {
    body: (
      <>
        Global Cleantech Innovation Programme (GCIP) / UK Department for Business and Trade (2026).{' '}
        <strong>Nigeria plastic recycling market estimate.</strong>
      </>
    ),
  },
  {
    body: (
      <>
        Mordor Intelligence.{' '}
        <strong>Africa Waste Management Market — Size, Share, Trends.</strong> Market growth
        projection.
      </>
    ),
  },
];

export default function Impact() {
  return (
    <>
      <section className="page-hero impact-hero">
        <span className="impact-globe" aria-hidden="true">🌍</span>
        <h1>The Problem Behind EcoCycle Hub</h1>
        <p>
          Why blocked drains and uncollected waste matter — and how impact will be measured. Every
          figure on this page comes from a named source.
        </p>
        <div className="impact-stat-grid">
          <div className="impact-stat">
            <strong>13,000 t</strong>
            <span>Solid waste generated daily in Lagos</span>
          </div>
          <div className="impact-stat">
            <strong>30–70%</strong>
            <span>Formally collected</span>
          </div>
          <div className="impact-stat">
            <strong>2.4m</strong>
            <span>Displaced by the 2022 floods</span>
          </div>
          <div className="impact-stat">
            <strong>US$6.7bn</strong>
            <span>Lost to the 2022 floods</span>
          </div>
        </div>
      </section>

      <section className="section impact-section">
        <div className="container impact-container">
          <div className="card chain-card">
            <h2>From bin to flood, in four links</h2>
            <p className="muted">How uncollected waste becomes a drainage problem.</p>
            <ol className="chain-steps">
              {chain.map((step, i) => (
                <li className="chain-step" key={step.title}>
                  <span className="chain-num">{i + 1}</span>
                  <div>
                    <strong>{step.title}</strong>
                    <p>{step.text}</p>
                    <em>{step.source}</em>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <figure className="card quote-card">
            <blockquote>
              “Here, drains frequently become clogged with plastic waste, causing recurrent flooding
              and harming the marine ecosystem.”
            </blockquote>
            <figcaption>World Bank, Improving Solid Waste and Plastics Management in Lagos State (2024)</figcaption>
          </figure>

          <div>
            <h2 className="impact-heading">What that costs</h2>
            <div className="impact-card-grid">
              {costs.map((card) => {
                const Icon = card.icon;
                return (
                  <article className="impact-card card" key={card.title}>
                    <span className="impact-icon" style={{ background: card.bg, color: card.color }}>
                      <Icon size={22} />
                    </span>
                    <div>
                      <h3>{card.title}</h3>
                      <strong>{card.subtitle}</strong>
                      <p>{card.text}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="card chain-card">
            <h2>How impact gets measured here</h2>
            <p className="muted">
              We do not publish platform-wide tonnage yet. When we do, it will come from the records
              the product already keeps — not from estimates.
            </p>
            <div className="impact-card-grid measurement-grid">
              {measurement.map(({ icon: Icon, title, text }) => (
                <article className="impact-card card" key={title}>
                  <span className="impact-icon" style={{ background: '#E8F5E9', color: '#2E7D32' }}>
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="impact-note">
              Until that reporting ships, this page describes the problem and the methodology — not
              our performance.
            </p>
          </div>

          <div className="card chain-card">
            <h2>Why the model can scale</h2>
            <div className="market-stats">
              <div className="market-stat">
                <strong>US$10bn</strong>
                <span>Nigeria's plastic recycling market potential (GCIP / UK DBT, 2026)</span>
              </div>
              <div className="market-stat">
                <strong>$44.1bn → $62.7bn</strong>
                <span>Africa's waste-management market, 2025–2030 (Mordor Intelligence)</span>
              </div>
            </div>
            <p className="muted market-note">
              The constraint is not demand for recycled material — it is consistent, clean supply.
              Paying suppliers and verifying weight is how we create it.
            </p>
          </div>

          <div className="card chain-card" id="sources">
            <h2>Sources</h2>
            <ol className="source-list">
              {sources.map((s, i) => (
                <li key={i}>
                  <span>{i + 1}</span>
                  <div>{s.body}</div>
                </li>
              ))}
            </ol>
            <p className="impact-note">
              Figures are quoted from these publications. Where a number is a national total rather
              than a Lagos figure, the label says so.
            </p>
          </div>

          <div className="impact-cta">
            <h2>Recycle before it reaches the drain</h2>
            <p>
              Every kilogram collected at the door is a kilogram that never blocks a gutter. Join
              the platform and get paid for what you sort.
            </p>
            <div className="impact-cta-actions">
              <Link to="/sign-up" className="btn btn-white">
                Start recycling free <ArrowRight size={16} />
              </Link>
              <Link to="/how-it-works" className="btn btn-outline-light">
                How it works
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
