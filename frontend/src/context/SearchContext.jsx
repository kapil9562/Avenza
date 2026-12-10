import { useState } from "react";
import { SearchContext } from "./context";

export const SearchProvider = ({ children }) => {
  const [searchResults, setSearchResults] = useState([]);

  const value = {
    searchResults,
    setSearchResults
  };

  return (
    <SearchContext.Provider value={value}>
      {children}
    </SearchContext.Provider>
  );
};
