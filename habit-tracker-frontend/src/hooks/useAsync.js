import { useState, useCallback } from 'react';
import { useLanguage } from '../context/LanguageContext';

export const useAsync = () => {
  const [status, setStatus] = useState('idle');
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const { t } = useLanguage();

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
        err?.response?.data?.message || err?.message || t('error.generic');
      if (err?.code === 'ECONNABORTED') {
        errorMessage = t('error.timeout');
      } else if (!err?.response && err?.message === 'Network Error') {
        errorMessage = t('error.network');
      }
      setError(errorMessage);
      setStatus('error');
      throw err;
    }
  }, [t]);

  return { execute, status, data, error, setData, isLoading: status === 'loading' };
};
