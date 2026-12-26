import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'habit-tracker-lang';

const translations = {
  en: {
    'meta.title': 'Habit Tracker',
    'common.daily': 'Daily',
    'common.weekly': 'Weekly',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
    'common.loading': 'Loading...',
    'common.home': 'Home',
    'common.app': 'App',
    'common.langLabel': 'Switch language',

    'landing.brand': 'Habit Tracker',
    'landing.nav.home': 'Home',
    'landing.nav.app': 'Open App',
    'landing.label': 'Personal habit tracking',
    'landing.title': 'Track, analyze, and keep your rhythm every day',
    'landing.subtitle': 'Create habits, check off daily progress, organize categories, and watch your streaks grow in one place.',
    'landing.cta.openApp': 'Go to App',
    'landing.cta.start': 'Get Started',
    'landing.cta.switchAccount': 'Switch Account',
    'landing.cta.createAccount': 'Create Account',
    'landing.preview.today': 'Today · 2 of 3',
    'landing.preview.habit1.title': 'Drink 2L of water',
    'landing.preview.habit1.meta': 'Daily · Health · Streak 12',
    'landing.preview.habit2.title': 'Morning workout',
    'landing.preview.habit2.meta': 'Daily · Fitness · Streak 7',
    'landing.preview.habit3.title': 'Read for 30 min',
    'landing.preview.habit3.meta': 'Daily · Growth · Streak 4',
    'landing.features.1': 'Track habits with categories and frequency',
    'landing.features.2': 'One-click check-ins and 30-day statistics',
    'landing.features.3': 'Clean interface with fast inline editing',
    'landing.steps.title': 'How it works',
    'landing.steps.1.title': 'Add a habit',
    'landing.steps.1.desc': 'Set a title, frequency (daily or weekly), and optional category.',
    'landing.steps.2.title': 'Check off progress',
    'landing.steps.2.desc': 'Mark habits as done with a single click right from your dashboard.',
    'landing.steps.3.title': 'Keep your streak',
    'landing.steps.3.desc': 'Watch your 30-day completion rate and stay consistent every day.',

    'auth.login.title': 'Sign in',
    'auth.login.submit': 'Sign in',
    'auth.login.submitting': 'Signing in...',
    'auth.login.noAccount': "Don't have an account?",
    'auth.login.registerLink': 'Sign up',
    'auth.register.title': 'Create account',
    'auth.register.submit': 'Sign up',
    'auth.register.submitting': 'Creating account...',
    'auth.register.hasAccount': 'Already have an account?',
    'auth.register.loginLink': 'Sign in',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.backHome': '← Back to home',

    'dashboard.title': 'Habit Tracker',
    'dashboard.subtitle': 'Add habits, check off progress, and manage your categories.',
    'dashboard.homeLink': 'Home',
    'dashboard.logout': 'Log out',
    'dashboard.stats.aria': 'Summary statistics',
    'dashboard.stats.total': 'Total habits',
    'dashboard.stats.today': 'Done today',
    'dashboard.stats.avg': 'Avg progress',
    'dashboard.stats.streak': 'Best streak',

    'form.add.title': 'Add habit',
    'form.add.placeholder': 'e.g. Drink 8 glasses of water',
    'form.add.noCategory': 'No category',
    'form.add.submit': 'Add',
    'form.add.submitting': 'Adding...',
    'form.add.errorPrefix': 'Error',

    'filter.loading': 'Loading categories...',
    'filter.all': 'All',
    'filter.uncategorized': 'Uncategorized',

    'habit.progress': 'Progress {pct}%',
    'habit.streak': 'Streak {streak}',
    'habit.doneToday': 'Done today',
    'habit.notDoneToday': 'Not done yet today',
    'habit.confirmDelete': 'Are you sure you want to delete the habit "{title}"?',
    'habit.title.save': 'Save changes',
    'habit.title.cancel': 'Cancel',
    'habit.title.check': 'Mark as done',
    'habit.title.edit': 'Edit',
    'habit.title.delete': 'Delete',

    'list.errorPrefix': 'Error',
    'list.emptyFiltered.title': 'No habits in this category yet',
    'list.emptyFiltered.desc': 'Select another category or add a new habit above.',
    'list.empty.title': 'You have no habits yet',
    'list.empty.desc': 'Add your first habit using the form above, or start with a quick preset:',
    'list.quick.1': 'Drink water',
    'list.quick.2': '15-min workout',
    'list.quick.3': 'Read for 20 min',

    'category.title': 'Categories',
    'category.placeholder': 'Category name',
    'category.create': 'Create',
    'category.confirmDelete': 'Delete category "{name}"? Habits in it will become uncategorized.',
    'category.deleteError': 'Failed to delete category.',
    'category.delete': 'Delete',

    'notify.fetchHabitsError': 'Failed to load habits.',
    'notify.addHabitSuccess': 'Habit added successfully!',
    'notify.addHabitError': 'Failed to add habit.',
    'notify.deleteHabitSuccess': 'Habit deleted.',
    'notify.deleteHabitError': 'Failed to delete habit.',
    'notify.updateHabitSuccess': 'Habit updated.',
    'notify.updateHabitError': 'Failed to update habit.',
    'notify.checkHabitSuccess': 'Done! Keep it up!',
    'notify.checkHabitError': 'Failed to check off habit.',

    'error.generic': 'Something went wrong. Please try again.',
    'error.timeout': 'Server is not responding (timeout). Render backend may be waking up — please try again in a minute.',
    'error.network': 'Could not reach the server. Check your connection or backend status.',
  },
  ru: {
    'meta.title': 'Трекер привычек',
    'common.daily': 'Ежедневно',
    'common.weekly': 'Еженедельно',
    'common.save': 'Сохранить',
    'common.cancel': 'Отмена',
    'common.edit': 'Редактировать',
    'common.delete': 'Удалить',
    'common.loading': 'Загрузка...',
    'common.home': 'Главная',
    'common.app': 'Приложение',
    'common.langLabel': 'Переключить язык',

    'landing.brand': 'Habit Tracker',
    'landing.nav.home': 'Главная',
    'landing.nav.app': 'Приложение',
    'landing.label': 'Личный контроль привычек',
    'landing.title': 'Отмечайте, анализируйте и держите ритм каждый день',
    'landing.subtitle': 'Создавайте привычки, отмечайте выполнение, управляйте категориями и следите за прогрессом в одном месте.',
    'landing.cta.openApp': 'Перейти в приложение',
    'landing.cta.start': 'Начать',
    'landing.cta.switchAccount': 'Сменить аккаунт',
    'landing.cta.createAccount': 'Создать аккаунт',
    'landing.preview.today': 'Сегодня · 2 из 3',
    'landing.preview.habit1.title': 'Пить 2 л воды',
    'landing.preview.habit1.meta': 'Ежедневно · Здоровье · Стрик 12',
    'landing.preview.habit2.title': 'Утренняя зарядка',
    'landing.preview.habit2.meta': 'Ежедневно · Спорт · Стрик 7',
    'landing.preview.habit3.title': 'Читать 30 минут',
    'landing.preview.habit3.meta': 'Ежедневно · Развитие · Стрик 4',
    'landing.features.1': 'Трек привычек с категориями и частотой',
    'landing.features.2': 'Отметка выполнения и статистика за 30 дней',
    'landing.features.3': 'Простой интерфейс с быстрым редактированием',
    'landing.steps.title': 'Как это работает',
    'landing.steps.1.title': 'Добавьте привычку',
    'landing.steps.1.desc': 'Укажите название, частоту (ежедневно или еженедельно) и категорию.',
    'landing.steps.2.title': 'Отмечайте выполнение',
    'landing.steps.2.desc': 'Фиксируйте прогресс одним кликом прямо из списка на дашборде.',
    'landing.steps.3.title': 'Следите за стриком',
    'landing.steps.3.desc': 'Наблюдайте процент выполнения за 30 дней и удерживайте ритм.',

    'auth.login.title': 'Вход',
    'auth.login.submit': 'Войти',
    'auth.login.submitting': 'Входим...',
    'auth.login.noAccount': 'Нет аккаунта?',
    'auth.login.registerLink': 'Зарегистрируйтесь',
    'auth.register.title': 'Регистрация',
    'auth.register.submit': 'Зарегистрироваться',
    'auth.register.submitting': 'Регистрируем...',
    'auth.register.hasAccount': 'Уже есть аккаунт?',
    'auth.register.loginLink': 'Войти',
    'auth.email': 'Email',
    'auth.password': 'Пароль',
    'auth.backHome': '← На главную',

    'dashboard.title': 'Трекер привычек',
    'dashboard.subtitle': 'Добавляйте привычки, отмечайте выполнение и управляйте категориями.',
    'dashboard.homeLink': 'На главную',
    'dashboard.logout': 'Выйти',
    'dashboard.stats.aria': 'Сводная статистика',
    'dashboard.stats.total': 'Всего привычек',
    'dashboard.stats.today': 'Выполнено сегодня',
    'dashboard.stats.avg': 'Средний прогресс',
    'dashboard.stats.streak': 'Лучший стрик',

    'form.add.title': 'Добавить привычку',
    'form.add.placeholder': 'Например, пить 8 стаканов воды',
    'form.add.noCategory': 'Без категории',
    'form.add.submit': 'Добавить',
    'form.add.submitting': 'Добавляем...',
    'form.add.errorPrefix': 'Ошибка',

    'filter.loading': 'Загружаем категории...',
    'filter.all': 'Все',
    'filter.uncategorized': 'Без категории',

    'habit.progress': 'Прогресс {pct}%',
    'habit.streak': 'Стрик {streak}',
    'habit.doneToday': 'Выполнено сегодня',
    'habit.notDoneToday': 'Ещё не выполнено сегодня',
    'habit.confirmDelete': 'Вы уверены, что хотите удалить привычку "{title}"?',
    'habit.title.save': 'Сохранить изменения',
    'habit.title.cancel': 'Отменить',
    'habit.title.check': 'Отметить выполнение',
    'habit.title.edit': 'Редактировать',
    'habit.title.delete': 'Удалить',

    'list.errorPrefix': 'Ошибка',
    'list.emptyFiltered.title': 'В этой категории пока нет привычек',
    'list.emptyFiltered.desc': 'Выберите другую категорию или добавьте новую привычку выше.',
    'list.empty.title': 'У вас пока нет привычек',
    'list.empty.desc': 'Добавьте свою первую привычку в форме выше или начните с готового варианта:',
    'list.quick.1': 'Пить воду',
    'list.quick.2': 'Зарядка 15 минут',
    'list.quick.3': 'Чтение 20 минут',

    'category.title': 'Категории',
    'category.placeholder': 'Название категории',
    'category.create': 'Создать',
    'category.confirmDelete': 'Удалить категорию "{name}"? Привычки останутся без категории.',
    'category.deleteError': 'Не удалось удалить категорию.',
    'category.delete': 'Удалить',

    'notify.fetchHabitsError': 'Не удалось загрузить список привычек.',
    'notify.addHabitSuccess': 'Привычка успешно добавлена!',
    'notify.addHabitError': 'Не удалось добавить привычку.',
    'notify.deleteHabitSuccess': 'Привычка удалена.',
    'notify.deleteHabitError': 'Не удалось удалить привычку.',
    'notify.updateHabitSuccess': 'Привычка обновлена.',
    'notify.updateHabitError': 'Не удалось обновить привычку.',
    'notify.checkHabitSuccess': 'Готово! Так держать!',
    'notify.checkHabitError': 'Не удалось отметить привычку.',

    'error.generic': 'Что-то пошло не так. Попробуйте ещё раз.',
    'error.timeout': 'Сервер не отвечает (таймаут). Возможно, бэкенд на Render просыпается — попробуйте через минуту.',
    'error.network': 'Не удалось связаться с сервером. Проверьте подключение или статус бэкенда.',
  },
};

const LanguageContext = createContext();

const getInitialLang = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ru') return saved;
  } catch {
    // Ignore storage errors (e.g. private browsing)
  }
  return 'en';
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLangState] = useState(getInitialLang);

  const setLang = useCallback((nextLang) => {
    if (nextLang !== 'en' && nextLang !== 'ru') return;
    setLangState(nextLang);
    try {
      localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'ru' : 'en');
  }, [lang, setLang]);

  const t = useCallback(
    (key, params) => {
      const dict = translations[lang] || translations.en;
      let text = dict[key] ?? translations.en[key] ?? key;
      if (params) {
        Object.entries(params).forEach(([k, v]) => {
          text = text.replace(`{${k}}`, String(v));
        });
      }
      return text;
    },
    [lang]
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t('meta.title');
  }, [lang, t]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
