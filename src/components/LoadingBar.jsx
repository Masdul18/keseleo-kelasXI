import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

function LoadingBar() {
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 400); // Match with page transition duration

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div className={`loading-bar ${loading ? 'loading' : ''}`} />
  );
}

export default LoadingBar;
