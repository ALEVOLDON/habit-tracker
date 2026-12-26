import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAsync } from '../hooks/useAsync';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';
import { LanguageToggle } from '../components/LanguageToggle';

const RegisterPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { execute, error, isLoading } = useAsync();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await execute(() => api.register({ email, password }));
      navigate('/login');
    } catch (err) {
      console.error('Registration failed', err);
    }
  };

  return (
    <div className="auth-card">
      <div className="auth-top">
        <h2>{t('auth.register.title')}</h2>
        <LanguageToggle />
      </div>
      <form onSubmit={handleSubmit} className="auth-form">
        <label>{t('auth.email')}</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <label>{t('auth.password')}</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={isLoading}>
          {isLoading ? t('auth.register.submitting') : t('auth.register.submit')}
        </button>
      </form>
      <p className="muted">
        {t('auth.register.hasAccount')} <Link to="/login">{t('auth.register.loginLink')}</Link>
      </p>
      <p className="muted auth-home-link">
        <Link to="/">{t('auth.backHome')}</Link>
      </p>
    </div>
  );
};

export default RegisterPage;
