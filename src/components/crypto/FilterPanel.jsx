import { createContext, useContext } from 'react'

const FilterContext = createContext(null)

function useFilterContext() {
  const ctx = useContext(FilterContext)
  if (!ctx) {
    throw new Error('FilterPanel compound components must be used inside <FilterPanel>')
  }
  return ctx
}

function FilterPanel({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  sortBy,
  onSortChange,
  onReset,
  children
}) {
  return (
    <FilterContext.Provider
      value={{
        search,
        onSearchChange,
        category,
        onCategoryChange,
        sortBy,
        onSortChange,
        onReset
      }}
    >
      <div className="filter-panel" role="region" aria-label="Cryptocurrency filters">
        {children}
      </div>
    </FilterContext.Provider>
  )
}

FilterPanel.Search = function FilterSearch({ placeholder = 'Search by name or ticker...' }) {
  const { search, onSearchChange } = useFilterContext()
  return (
    <div className="filter-search">
      <label htmlFor="coin-search-input" className="visually-hidden">
        Search cryptocurrencies
      </label>
      <input
        id="coin-search-input"
        type="search"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  )
}

FilterPanel.Category = function FilterCategory({ options }) {
  const { category, onCategoryChange } = useFilterContext()
  return (
    <div className="filter-group">
      <label htmlFor="coin-category-select">Filter:</label>
      <select
        id="coin-category-select"
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  )
}

FilterPanel.Sort = function FilterSort({ options }) {
  const { sortBy, onSortChange } = useFilterContext()
  return (
    <div className="filter-group">
      <label htmlFor="coin-sort-select">Sort by:</label>
      <select
        id="coin-sort-select"
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  )
}

FilterPanel.Reset = function FilterReset() {
  const { onReset } = useFilterContext()
  return (
    <button type="button" className="btn-outline" onClick={onReset}>
      Reset Filters
    </button>
  )
}

export default FilterPanel