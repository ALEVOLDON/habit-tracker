import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { LanguageToggle } from '../components/LanguageToggle';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  const { isAuthenticated } = useAuth();
  const { t } = useLanguage();

  const features = [
    t('landing.features.1'),
    t('landing.features.2'),
    t('landing.features.3'),
  ];

  const previewHabits = [
    { title: t('landing.preview.habit1.title'), meta: t('landing.preview.habit1.meta'), pct: 86, done: true },
    { title: t('landing.preview.habit2.title'), meta: t('landing.preview.habit2.meta'), pct: 74, done: true },
    { title: t('landing.preview.habit3.title'), meta: t('landing.preview.habit3.meta'), pct: 60, done: false },
  ];

  const steps = [
    { num: '1', title: t('landing.steps.1.title'), desc: t('landing.steps.1.desc') },
    { num: '2', title: t('landing.steps.2.title'), desc: t('landing.steps.2.desc') },
    { num: '3', title: t('landing.steps.3.title'), desc: t('landing.steps.3.desc') },
  ];

  const primaryCta = isAuthenticated
    ? { to: '/app', label: t('landing.cta.openApp') }
    : { to: '/login', label: t('landing.cta.start') };
  const secondaryCta = isAuthenticated
    ? { to: '/login', label: t('landing.cta.switchAccount') }
    : { to: '/register', label: t('landing.cta.createAccount') };

  return (
    <div className="landing">
      <header className="landing-header">
        <div className="brand">{t('landing.brand')}</div>
        <div className="header-actions">
          <LanguageToggle />
          <div className="cta-row">
            <Link className="btn ghost nav-home-link" to="/">{t('landing.nav.home')}</Link>
            <Link className="btn" to="/app">{t('landing.nav.app')}</Link>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="hero-text">
          <p className="label">{t('landing.label')}</p>
          <h1>{t('landing.title')}</h1>
          <p className="muted">{t('landing.subtitle')}</p>
          <div className="cta-row hero-cta">
            <Link className="btn" to={primaryCta.to}>{primaryCta.label}</Link>
            <Link className="btn ghost" to={secondaryCta.to}>{secondaryCta.label}</Link>
          </div>
        </div>
        <div className="hero-card" aria-hidden="true">
          <div className="preview-header">
            <strong>{t('landing.preview.today')}</strong>
            <span>67%</span>
          </div>
          <div className="preview-list">
            {previewHabits.map((habit) => (
              <div className="preview-item" key={habit.title}>
                <div className="preview-item-content">
                  <div className="preview-item-title">{habit.title}</div>
                  <div className="preview-item-meta">{habit.meta}</div>
                  <div className="preview-bar">
                    <span style={{ width: `${habit.pct}%` }} />
                  </div>
                </div>
                <div className={`preview-check${habit.done ? ' done' : ''}`}>✓</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="features">
        {features.map((item) => (
          <div className="feature-card" key={item}>
            <div className="feature-dot" />
            <p>{item}</p>
          </div>
        ))}
      </section>

      <section className="steps-section">
        <h2 className="steps-title">{t('landing.steps.title')}</h2>
        <div className="steps-grid">
          {steps.map((step) => (
            <div className="step-card" key={step.num}>
              <div className="step-num">{step.num}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LandingPage;