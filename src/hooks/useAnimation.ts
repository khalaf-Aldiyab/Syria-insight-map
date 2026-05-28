import { useEffect, useState } from 'react';

export const useAnimation = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
      }
    });

    return () => observer.disconnect();
  }, []);

  return isVisible;
};
