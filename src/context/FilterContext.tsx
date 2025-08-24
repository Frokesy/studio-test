/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, type ReactNode } from "react";

interface FilterContextType {
  selectedFilters: Record<string, string[]>;
  toggleFilter: (type: string, value: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export const useFilter = () => {
  const context = useContext(FilterContext);
  if (!context) throw new Error("useFilter must be used within FilterProvider");
  return context;
};

export const FilterProvider = ({ children }: { children: ReactNode }) => {
  const [selectedFilters, setSelectedFilters] = useState<
    Record<string, string[]>
  >({});
  const [searchTerm, setSearchTerm] = useState("");

  const toggleFilter = (type: string, value: string) => {
    setSelectedFilters((prev) => {
      const existing = prev[type] || [];
      const updated = existing.includes(value)
        ? existing.filter((v) => v !== value)
        : [...existing, value];
      return { ...prev, [type]: updated };
    });
  };

  return (
    <FilterContext.Provider
      value={{ selectedFilters, toggleFilter, searchTerm, setSearchTerm }}
    >
      {children}
    </FilterContext.Provider>
  );
};
