import { useCallback, useEffect, useRef, useState } from 'react';

export function useToastViewModel() {
  const [message, setMessage] = useState('');
  const timerRef = useRef(null);

  const showToast = useCallback((nextMessage) => {
    setMessage(nextMessage);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setMessage(''), 2600);
  }, []);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  return { message, showToast };
}
