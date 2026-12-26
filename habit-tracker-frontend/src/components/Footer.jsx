import { LanguageToggle } from './LanguageToggle';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div>© {year} alevoldon</div>
      <div className="footer-right">
        <LanguageToggle className="lang-toggle-sm" />
        <div className="footer-links">
          <a href="https://github.com/ALEVOLDON" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://github.com/ALEVOLDON/habit-tracker" target="_blank" rel="noreferrer">Repo</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
