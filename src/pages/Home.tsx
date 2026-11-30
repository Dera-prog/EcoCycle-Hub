import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Banknote,
  Building2,
  CalendarDays,
  Check,
  Factory,
  Leaf,
  Play,
  Recycle,
  Scale,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { categories, categoryMap, formatNaira } from '../data';
import type { CategoryKey } from '../types';
import { ExploreCards } from '../components/ExploreMore';

const steps = [
  {
    icon: CalendarDays,
    title: 'Book a pickup',
    text: 'Choose a category, enter an estimated weight and pick a time slot. No minimum weight, no fee to schedule.',
  },
  {
    icon: Scale,
    title: 'Confirm the weight',
    text: 'Your agent weighs the load on a digital scale in front of you. The verified weight is what your payout is calculated on.',
  },
  {
    icon: Wallet,
    title: 'Get paid to your wallet',
    text: 'Earnings land in your EcoCycle wallet when the pickup completes. Withdraw to your Nigerian bank from the app.',
  },
];

const pillars = [
  {
    icon: Banknote,
    title: 'Paid by the kilogram',
    text: 'Every accepted category has a published rate. Households and businesses are paid for what they supply — they are not customers.',
  },
  {
    icon: Recycle,
    title: 'Collected at the door',
    text: 'Schedulable pickups by vetted agents across Lagos mainland and island service areas, with pricing that reflects the route.',
  },
  {
    icon: Scale,
    title: 'Weighed in front of you',
    text: 'The agent confirms the weight on a digital scale at pickup. That verified weight — not the estimate — sets the payout.',
  },
  {
    icon: Factory,
    title: 'Moved as clean material',
    text: 'Sorted and baled recyclables go to partner processors, who pay market rates for consistent, contamination-free supply.',
  },
];

const money = [
  {
    icon: Factory,
    tag: 'Primary revenue',
    title: 'Material sales',
    text: 'We buy sorted recyclables at the published rates, grade and bale them, and sell to processors at market prices. The spread funds collection, payouts and the platform.',
  },
  {
    icon: Building2,
    tag: 'B2B',
    title: 'Collection contracts',
    text: 'Restaurants, offices, schools and estates pay a monthly fee for scheduled pickups and reporting — typically below the disposal costs they replace.',
  },
  {
    icon: ShieldCheck,
    tag: 'EPR & public',
    title: 'Producer-responsibility funds',
    text: 'Companies responsible for packaging, and city clean-up programmes, fund recovery of their materials and priority neighbourhoods, reported against a tonnage ledger.',
  },
];

const builtNow = [
  'Accounts, sign-in and phone OTP',
  'Pickup scheduling with service-area pricing',
  'Wallet, double-entry ledger and payout requests',
  'Agent tools and an operations console',
  'API test suite and CI on every push',
];

const builtNext = [
  'Hosted production API (the backend runs locally today)',
  'Live bank payouts through Paystack',
  'Recycling-company onboarding and depot intake',
  'Published impact reporting from verified weights',
];

const quickWeights = [5, 10, 20, 50];

export default function Home() {
  const [calcKey, setCalcKey] = useState<CategoryKey>('plastic');
  const [weight, setWeight] = useState(10);
  const calc = categoryMap[calcKey];
  const earning = weight * calc.rate;

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="hero-pill">
              <Leaf size={14} /> Nigeria's recycling platform
            </span>
            <h1>
              Turn waste into income
              <br />
              <span>before it reaches the drain</span>
            </h1>
            <p>
              Lagos generates about 13,000 tonnes of solid waste a day, and as little as a third is
              formally collected. The rest ends up in gutters, roadsides and canals. EcoCycle Hub
              pays people for sorted recyclables, collects them at the door, and passes clean
              material to processors.
            </p>
            <div className="hero-actions">
              <Link to="/sign-up" className="btn btn-white">
                Start recycling free <ArrowRight size={18} />
              </Link>
              <Link to="/impact" className="btn btn-outline-light">
                <Play size={16} /> The problem, sourced
              </Link>
            </div>
            <div className="hero-tags">
              <span>
                <Check size={13} strokeWidth={3} /> Free for households
              </span>
              <span>
                <Check size={13} strokeWidth={3} /> Weighed in front of you
              </span>
              <span>
                <Check size={13} strokeWidth={3} /> Published rates
              </span>
            </div>
            <dl className="hero-stats">
              <div>
                <dt>13,000 t</dt>
                <dd>Waste generated daily in Lagos</dd>
              </div>
              <div>
                <dt>30–70%</dt>
                <dd>Formally collected</dd>
              </div>
              <div>
                <dt>2.4m</dt>
                <dd>Displaced by 2022 floods</dd>
              </div>
              <div>
                <dt>US$6.7bn</dt>
                <dd>Lost to the 2022 floods</dd>
              </div>
            </dl>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="phone">
              <div className="phone-screen">
                <div className="phone-status">
                  <span>9:41</span>
                  <span className="phone-dots">●●●</span>
                </div>
                <div className="phone-greet">
                  <span>Good morning,</span>
                  <strong>Amaka 👋</strong>
                </div>
                <div className="phone-earn">
                  <span>Wallet balance</span>
                  <strong>₦48,200</strong>
                  <em>+₦3,400 this month</em>
                </div>
                <div className="phone-pickup">
                  <span className="phone-pickup-icon">
                    <Recycle size={15} />
                  </span>
                  <div>
                    <strong>Plastic Collection</strong>
                    <span>Today 2:00 PM · 4.5 kg</span>
                  </div>
                  <em>Soon</em>
                </div>
                <div className="phone-actions">
                  <span className="pa green"><Recycle size={17} />Recycle</span>
                  <span className="pa blue"><CalendarDays size={17} />Schedule</span>
                  <span className="pa purple"><Wallet size={17} />Wallet</span>
                </div>
              </div>
            </div>
            <div className="float-card float-eco">
              <span className="float-icon green"><Scale size={16} /></span>
              <strong>Verified weight</strong>
              <span>Checked on a digital scale</span>
            </div>
            <div className="float-card float-badge">
              <span className="float-icon gold">🥇</span>
              <strong>Gold Recycler</strong>
              <span>1,240 kg total</span>
            </div>
            <div className="float-card float-paid">
              <span className="float-icon paid">
                <Check size={15} />
              </span>
              <strong>₦360 credited</strong>
              <span>Plastic · 4.5 kg</span>
            </div>
          </div>
        </div>
      </section>

      <section className="rate-strip" aria-label="Published recycling rates">
        <div className="container rate-strip-head">
          <span className="rate-tag">
            <i aria-hidden="true" /> Published rates · Lagos · Nov 2026
          </span>
          <Link to="/categories">
            Compare all 8 categories <ArrowRight size={14} />
          </Link>
        </div>
        <div className="ticker-viewport">
          <ul className="ticker-track">
            {[...categories, ...categories].map((c, i) => (
              <li key={`${c.key}-${i}`} aria-hidden={i >= categories.length}>
                <i style={{ background: c.color }} />
                <span>{c.name}</span>
                <strong>{formatNaira(c.rate)}/kg</strong>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section problem-section" id="problem">
        <div className="container problem-layout">
          <div className="problem-copy">
            <span className="eyebrow">The problem</span>
            <h2>Waste doesn't disappear. It blocks the drains.</h2>
            <p>
              When collection fails, waste is dumped in gutters, on roadsides and in canals. The
              drains clog; the rains arrive; streets that should drain flood instead.
            </p>
            <p>
              The World Bank found that Lagos generates about 13,000 tonnes of solid waste every
              day and that only 30–70% is formally collected. Waste that never reaches a dumpsite
              often ends up in canals and drains — the same channels stormwater needs.
            </p>
            <Link to="/impact" className="link-btn strong">
              Read the full problem and sources <ArrowRight size={15} />
            </Link>
          </div>
          <div className="problem-stats">
            <article className="problem-stat">
              <strong>13,000 t</strong>
              <span>solid waste generated in Lagos every day</span>
              <em>World Bank, 2024</em>
            </article>
            <article className="problem-stat">
              <strong>30–70%</strong>
              <span>is formally collected; the rest is mismanaged</span>
              <em>World Bank, 2024</em>
            </article>
            <article className="problem-stat">
              <strong>2.4m</strong>
              <span>people displaced by Nigeria's 2022 floods</span>
              <em>World Bank, 2024</em>
            </article>
            <article className="problem-stat">
              <strong>US$6.7bn</strong>
              <span>lost to the 2022 floods — 1.6% of GDP</span>
              <em>World Bank, 2024</em>
            </article>
          </div>
        </div>
        <div className="container">
          <p className="source-note">
            Sources: World Bank, <em>Improving Solid Waste and Plastics Management in Lagos State</em>{' '}
            (2024); World Bank, <em>Barriers and Solutions for Sustainable Household Waste
            Management in Lagos</em> (2024); World Bank, <em>Assessment of Flood and Drought Risk
            Management in Nigeria</em> (2024). Full citations on the{' '}
            <Link to="/impact#sources">Impact page</Link>.
          </p>
        </div>
      </section>

      <section className="section section-solution">
        <div className="container">
          <header className="section-head">
            <span className="eyebrow">The solution</span>
            <h2>A paid, verified route out of the dump</h2>
            <p>Make the informal supply chain visible, weighed, and worth something.</p>
          </header>
          <div className="pillar-grid">
            {pillars.map(({ icon: Icon, title, text }) => (
              <article className="card pillar-card" key={title}>
                <span className="flow-icon">
                  <Icon size={22} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-features">
        <div className="container">
          <header className="section-head">
            <span className="eyebrow">Explore the platform</span>
            <h2>Everything You Need</h2>
            <p>Explore what EcoCycle Hub has to offer</p>
          </header>
          <ExploreCards />
        </div>
      </section>

      <section className="section section-calculator" id="calculator">
        <div className="container calc-grid">
          <div className="calc-copy">
            <span className="eyebrow">Know your worth</span>
            <h2>Every kilogram has a price.</h2>
            <p>
              Pick a category and slide the weight to see what today's published rate would pay.
              Estimates are clear, and the final amount is set by the weight your agent verifies.
            </p>
            <ul className="calc-points">
              <li>
                <Check size={14} /> Paid per kilo at the published category rate
              </li>
              <li>
                <Check size={14} /> Weight confirmed by the agent on a digital scale
              </li>
              <li>
                <Check size={14} /> Withdraw to any Nigerian bank from your wallet
              </li>
            </ul>
            <Link to="/sign-up" className="btn btn-primary">
              Start earning today <ArrowRight size={17} />
            </Link>
          </div>

          <div className="calc-card">
            <div className="calc-accent" style={{ background: calc.color }} aria-hidden="true" />
            <header>
              <span>Earnings calculator</span>
              <span className="calc-live">
                <i /> Published rates
              </span>
            </header>

            <div className="calc-cats" role="group" aria-label="Waste category">
              {categories.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  className={calcKey === c.key ? 'is-active' : ''}
                  aria-pressed={calcKey === c.key}
                  onClick={() => setCalcKey(c.key)}
                >
                  <i style={{ background: c.color }} /> {c.name}
                </button>
              ))}
            </div>

            <label className="calc-slider">
              <span>
                Weight <strong>{weight} kg</strong>
              </span>
              <input
                type="range"
                min={1}
                max={100}
                value={weight}
                aria-label="Weight in kilograms"
                onChange={(e) => setWeight(Number(e.target.value))}
                style={{ accentColor: calc.color }}
              />
              <span className="calc-scale">
                <span>1 kg</span>
                <span>100 kg</span>
              </span>
            </label>

            <div className="calc-chips" role="group" aria-label="Quick weights">
              {quickWeights.map((w) => (
                <button
                  key={w}
                  type="button"
                  className={weight === w ? 'is-active' : ''}
                  aria-pressed={weight === w}
                  onClick={() => setWeight(w)}
                >
                  {w} kg
                </button>
              ))}
            </div>

            <div className="calc-result" style={{ background: calc.bg }}>
              <span>You could earn</span>
              <strong>{formatNaira(earning)}</strong>
              <em>
                {formatNaira(calc.rate)} per kg · {calc.name.toLowerCase()} waste
              </em>
            </div>
            <p className="calc-tip">{calc.tip}</p>
            <p className="calc-note">
              Estimate only — your payout uses the agent-verified weight, not this estimate.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-steps">
        <div className="container">
          <header className="section-head">
            <span className="eyebrow">Simple by design</span>
            <h2>From bag to bank in three steps</h2>
            <p>No sorting skills, no minimum weight, no hidden deductions.</p>
          </header>
          <div className="flow-grid">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <article className="flow-card" key={title}>
                <span className="flow-num">0{i + 1}</span>
                <span className="flow-icon">
                  <Icon size={22} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="steps-cta">
            <Link to="/how-it-works" className="btn btn-outline">
              Full walkthrough
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-money">
        <div className="container">
          <header className="section-head">
            <span className="eyebrow">How the money works</span>
            <h2>We earn from the material, not from recyclers</h2>
            <p>
              Households and businesses are paid for what they supply. Revenue comes from what
              happens to the material afterwards.
            </p>
          </header>
          <div className="money-grid">
            {money.map(({ icon: Icon, tag, title, text }) => (
              <article className="money-card" key={title}>
                <span className="money-tag">{tag}</span>
                <span className="money-icon">
                  <Icon size={20} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <p className="money-note">
            <ShieldCheck size={15} /> No fee is charged to households, and nothing is deducted from
            a recycler's payout.
          </p>
        </div>
      </section>

      <section className="section section-build">
        <div className="container build-layout">
          <div className="build-copy">
            <span className="eyebrow">Where it stands</span>
            <h2>A working product, built in the open</h2>
            <p>
              The recycler app, agent tools and operations console are built and running. We have
              not invented users, tonnage or payouts to fill this page — here is what is connected
              today and what comes next.
            </p>
          </div>
          <div className="build-grid">
            <article className="card build-card">
              <h3>
                <Check size={17} /> Working today
              </h3>
              <ul>
                {builtNow.map((item) => (
                  <li key={item}>
                    <Check size={14} /> {item}
                  </li>
                ))}
              </ul>
            </article>
            <article className="card build-card is-next">
              <h3>
                <ArrowRight size={17} /> Next
              </h3>
              <ul>
                {builtNext.map((item) => (
                  <li key={item}>
                    <ArrowRight size={14} /> {item}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-business">
        <div className="container">
          <div className="journey-band business-band">
            <h2>Run a restaurant, office, school or estate?</h2>
            <p>Turn disposal costs into scheduled collections, with reporting on every kilogram.</p>
            <Link to="/pricing" className="btn btn-white">
              See business plans <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2>Put your recyclables to work</h2>
          <p>Free for households, paid by the kilogram, collected at the door.</p>
          <div className="cta-actions">
            <Link to="/sign-up" className="btn btn-white">
              Start recycling free <ArrowRight size={18} />
            </Link>
            <Link to="/how-it-works" className="btn btn-outline-light">
              <Play size={16} /> See How It Works
            </Link>
          </div>
          <div className="cta-trust">
            <span><Check size={13} /> Free for households</span>
            <span><Check size={13} /> Published rates</span>
            <span><Check size={13} /> Weighed in front of you</span>
          </div>
        </div>
      </section>
    </>
  );
}
