import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useAsync } from '../hooks/useAsync';
import { LanguageToggle } from '../components/LanguageToggle';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { execute, error, isLoading } = useAsync();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await execute(() => login({ email, password }));
      navigate('/app');
    } catch (err) {
      console.error('Login failed', err);
    }
  };

  return (
    <div className="auth-card">
      <div className="auth-top">
        <h2>{t('auth.login.title')}</h2>
        <LanguageToggle />
      </div>
      <form onSubmit={handleSubmit} className="auth-form">
        <label>{t('auth.email')}</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <label>{t('auth.password')}</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={isLoading}>
          {isLoading ? t('auth.login.submitting') : t('auth.login.submit')}
        </button>
      </form>
      <p className="muted">
        {t('auth.login.noAccount')} <Link to="/register">{t('auth.login.registerLink')}</Link>
      </p>
      <p className="muted auth-home-link">
        <Link to="/">{t('auth.backHome')}</Link>
      </p>
    </div>
  );
};

export default LoginPage;
