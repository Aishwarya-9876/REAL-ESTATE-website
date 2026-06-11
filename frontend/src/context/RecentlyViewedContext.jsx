import { createContext, useContext, useEffect, useState } from 'react';

const RecentlyViewedContext = createContext();
const MAX_RECENT = 6;

export const RecentlyViewedProvider = ({ children }) => {
  const [recentlyViewed, setRecentlyViewed] = useState(() => {
    const saved = localStorage.getItem('estatehub-recent');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('estatehub-recent', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  const addRecentlyViewed = (property) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((p) => p.id !== property.id);
      return [property, ...filtered].slice(0, MAX_RECENT);
    });
  };

  return (
    <RecentlyViewedContext.Provider value={{ recentlyViewed, addRecentlyViewed }}>
      {children}
    </RecentlyViewedContext.Provider>
  );
};

export const useRecentlyViewed = () => useContext(RecentlyViewedContext);
