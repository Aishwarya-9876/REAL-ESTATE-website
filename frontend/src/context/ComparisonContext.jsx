import { createContext, useContext, useState } from 'react';

const ComparisonContext = createContext();
const MAX_COMPARE = 3;

export const ComparisonProvider = ({ children }) => {
  const [compareList, setCompareList] = useState([]);

  const addToCompare = (property) => {
    setCompareList((prev) => {
      if (prev.find((p) => p.id === property.id)) return prev;
      if (prev.length >= MAX_COMPARE) return prev;
      return [...prev, property];
    });
  };

  const removeFromCompare = (propertyId) => {
    setCompareList((prev) => prev.filter((p) => p.id !== propertyId));
  };

  const clearCompare = () => setCompareList([]);

  const isInCompare = (propertyId) => compareList.some((p) => p.id === propertyId);

  return (
    <ComparisonContext.Provider
      value={{ compareList, addToCompare, removeFromCompare, clearCompare, isInCompare, maxCompare: MAX_COMPARE }}
    >
      {children}
    </ComparisonContext.Provider>
  );
};

export const useComparison = () => useContext(ComparisonContext);
