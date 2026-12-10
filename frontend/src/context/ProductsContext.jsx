
import { useState, useCallback, useMemo } from "react";
import { ProductsContext } from "./context";

export const ProductsProvider = ({ children }) => {
  const [cache, setCache] = useState({});
  const [categories, setCategories] = useState([]);

  const setProducts = useCallback((key, products) => {
    setCache(prev => ({
      ...prev,
      [key]: products
    }));
  }, []);

  const value = useMemo(() => ({
    cache,
    setCache,
    setProducts,
    categories,
    setCategories
  }), [cache, setProducts, categories]);

  return (
    <ProductsContext.Provider value={value}>
      {children}
    </ProductsContext.Provider>
  );
};
