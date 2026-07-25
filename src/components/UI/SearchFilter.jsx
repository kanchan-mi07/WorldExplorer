export const SearchFilter = ({
  search,
  setSearch,
  filter,
  setFilter,
  sortOrder,
  setSortOrder,
}) => {
  return (
    <div className="section-searchFilter container grid grid-four-cols">
      {/* Search Input */}
      <div>
        <input
          type="text"
          placeholder="Search country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Asc / Desc Sorting Buttons (Wrapped Together) */}
      <div className="sort-buttons">
        <button
          className={sortOrder === "asc" ? "active-btn" : ""}
          onClick={() => setSortOrder("asc")}
        >
          Asc
        </button>
        <button
          className={sortOrder === "desc" ? "active-btn" : ""}
          onClick={() => setSortOrder("desc")}
        >
          Desc
        </button>
      </div>

      {/* Region Dropdown Filter */}
      <div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="select-section"
        >
          <option value="all">All Regions</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>
    </div>
  );
};
