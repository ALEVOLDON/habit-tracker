import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const features = [
  'Трек привычек с категориями и частотой',
  'Отметка выполнения и статистика',
  'Простой интерфейс с быстрым редактированием',
];

const previewHabits = [
  { title: 'Пить 2 л воды', meta: 'Ежедневно · Здоровье · Стрик 12', pct: 86, done: true },
  { title: 'Утренняя зарядка', meta: 'Ежедневно · Спорт · Стрик 7', pct: 74, done: true },
  { title: 'Читать 30 минут', meta: 'Ежедневно · Развитие · Стрик 4', pct: 60, done: false },
];

const steps = [
  { num: '1', title: 'Добавьте привычку', desc: 'Укажите название, частоту (ежедневно или еженедельно) и категорию.' },
  { num: '2', title: 'Отмечайте выполнение', desc: 'Фиксируйте прогресс одним кликом прямо из списка на дашборде.' },
  { num: '3', title: 'Следите за стриком', desc: 'Наблюдайте процент выполнения за 30 дней и удерживайте ритм.' },
];

const LandingPage = () => {
  const { isAuthenticated } = useAuth();
  const primaryCta = isAuthenticated ? { to: '/app', label: 'Перейти в приложение' } : { to: '/login', label: 'Начать' };
  const secondaryCta = isAuthenticated ? { to: '/login', label: 'Сменить аккаунт' } : { to: '/register', label: 'Создать аккаунт' };

  return (
    <div className="landing">
      <header className="landing-header">
        <div className="brand">Habit Tracker</div>
        <div className="cta-row">
          <Link className="btn ghost" to="/">Главная</Link>
          <Link className="btn" to="/app">Приложение</Link>
        </div>
      </header>

      <section className="hero">
        <div className="hero-text">
          <p className="label">Личный контроль привычек</p>
          <h1>Отмечайте, анализируйте и держите ритм каждый день</h1>
          <p className="muted">Создавайте привычки, отмечайте выполнение, управляйте категориями и следите за прогрессом в одном месте.</p>
          <div className="cta-row">
            <Link className="btn" to={primaryCta.to}>{primaryCta.label}</Link>
            <Link className="btn ghost" to={secondaryCta.to}>{secondaryCta.label}</Link>
          </div>
        </div>
        <div className="hero-card" aria-hidden="true">
          <div className="preview-header">
            <strong>Сегодня · 2 из 3</strong>
            <span>67%</span>
          </div>
          <div className="preview-list">
            {previewHabits.map((habit) => (
              <div className="preview-item" key={habit.title}>
                <div style={{ flex: 1 }}>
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
        <h2 className="steps-title">Как это работает</h2>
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