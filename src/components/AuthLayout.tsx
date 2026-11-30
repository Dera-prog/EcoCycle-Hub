import type { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Leaf,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import { Logo } from './ui';
import { categories } from '../data';

const proofPoints = [
  { icon: Leaf, text: '8 recyclable categories paid by the kilo' },
  { icon: TrendingUp, text: 'Free doorstep pickups in Lagos & Abuja' },
  { icon: Wallet, text: 'Withdraw to any Nigerian bank, no payout fees' },
];

export default function AuthLayout({
  mode,
  title,
  subtitle,
  icon,
  plan,
  children,
}: {
  mode: 'signin' | 'signup';
  title: string;
  subtitle: string;
  icon: ReactNode;
  plan?: string | null;
  children: ReactNode;
}) {
  const navigate = useNavigate();
  const rates = categories.filter((c) => ['plastic', 'metal', 'electronic', 'paper'].includes(c.key));

  return (
    <div className={`auth-page auth-${mode}`}>
      <aside className="auth-aside" aria-label="Why recycle with EcoCycle Hub">
        <div className="auth-orb auth-orb-a" aria-hidden="true" />
        <div className="auth-orb auth-orb-b" aria-hidden="true" />
        <div className="auth-aside-inner">
          <Link to="/" className="auth-aside-brand" aria-label="EcoCycle Hub home">
            <Logo light />
          </Link>

          <div className="auth-aside-copy">
            <span className="auth-kicker">
              <Sparkles size={14} />
              {mode === 'signup' ? 'Start earning in minutes' : 'Welcome back, recycler'}
            </span>
            <h2>
              {mode === 'signup' ? (
                <>
                  Your waste is worth <em>more than you think.</em>
                </>
              ) : (
                <>
                  Your recyclables are <em>waiting to pay you.</em>
                </>
              )}
            </h2>
            <p>
              {mode === 'signup'
                ? 'Turn everyday plastic, paper and metal into money — collected at the door, weighed in front of you, paid to your wallet.'
                : 'Sign in to track today’s pickup, watch your balance grow, and keep your eco impact climbing.'}
            </p>

            <ul className="auth-points">
              {proofPoints.map(({ icon: Icon, text }) => (
                <li key={text}>
                  <span>
                    <Check size={13} strokeWidth={3} />
                  </span>
                  {text}
                </li>
              ))}
            </ul>

            <figure className="auth-quote">
              <span className="auth-fact-label">Why this matters</span>
              <blockquote>
                “Drains frequently become clogged with plastic waste, causing recurrent flooding.”
              </blockquote>
              <figcaption>
                <span>
                  <strong>World Bank, 2024</strong>
                  <em>Improving Solid Waste and Plastics Management in Lagos State</em>
                </span>
              </figcaption>
            </figure>
          </div>

          <div className="auth-rates" aria-label="Published recycling rates">
            <span className="auth-rates-label">Published rates</span>
            <div className="auth-rates-grid">
              {rates.map((c) => (
                <div key={c.key}>
                  <i style={{ background: c.color }} aria-hidden="true" />
                  <span>{c.name}</span>
                  <strong>₦{c.rate}/kg</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </aside>

      <main className="auth-panel">
        <header className="auth-top">
          <button
            type="button"
            className="icon-btn auth-back"
            aria-label="Go back"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft size={20} />
          </button>
          <Link to="/" className="auth-brand auth-brand-light" aria-label="EcoCycle Hub home">
            <Logo light compact />
          </Link>
          <Link to="/" className="auth-brand auth-brand-dark" aria-label="EcoCycle Hub home">
            <Logo compact />
          </Link>
        </header>

        <div className="auth-card">
          <div className="auth-card-head">
            <span className="auth-mark">{icon}</span>
            <h1>{title}</h1>
            <p>{subtitle}</p>
            {plan && <span className="auth-plan">Business plan selected · 30-day free trial</span>}
          </div>
          {children}
        </div>

        <p className="auth-foot">
          <ShieldCheck size={13} /> Secure sign-in · Free to join · No payout fees
        </p>
      </main>
    </div>
  );
}
