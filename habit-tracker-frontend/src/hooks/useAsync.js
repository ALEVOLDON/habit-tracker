import { useState, useCallback } from 'react';

export const useAsync = () => {
  const [status, setStatus] = useState('idle');
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  const execute = useCallback(async (asyncFn) => {
    setStatus('loading');
    setData(null);
    setError(null);
    try {
      const responseData = await asyncFn();
      setData(responseData);
      setStatus('success');
      return responseData;
    } catch (err) {
      let errorMessage =
        err?.response?.data?.message || err?.message || 'Что-то пошло не так. Попробуйте ещё раз.';
      if (err?.code === 'ECONNABORTED') {
        errorMessage = 'Сервер не отвечает (таймаут). Возможно, бэкенд на Render просыпается или недоступен — попробуйте через минуту.';
      } else if (!err?.response && err?.message === 'Network Error') {
        errorMessage = 'Не удалось связаться с сервером. Проверьте подключение или статус бэкенда.';
      }
      setError(errorMessage);
      setStatus('error');
      throw err;
    }
  }, []);

  return { execute, status, data, error, setData, isLoading: status === 'loading' };
};
