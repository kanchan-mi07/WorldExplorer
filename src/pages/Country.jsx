import { useEffect, useState, useTransition } from "react";
import { getCountryData } from "../api/postApi";
import { Loader } from "../components/UI/Loader";
import { CountryCard } from "../components/Layout/CountryCard";
import { SearchFilter } from "../components/UI/SearchFilter";

export const Country = () => {
  const [isPending, startTransition] = useTransition();
  const [countries, setCountries] = useState([]);

  // States for search, region filter, and sort order
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    startTransition(async () => {
      try {
        const res = await getCountryData();
        if (res && Array.isArray(res.data)) {
          setCountries(res.data);
        }
      } catch (error) {
        console.error("Failed to load country data:", error);
      }
    });
  }, []);

  if (isPending) return <Loader />;

  // Filter countries by search term & region
  const filteredCountries = countries.filter((country) => {
    const nameMatch =
      !search.trim() ||
      country.countryName?.toLowerCase().includes(search.toLowerCase().trim());

    const regionMatch =
      filter === "all" ||
      country.region?.toLowerCase() === filter.toLowerCase();

    return nameMatch && regionMatch;
  });

  // Sort ascending / descending by countryName
  filteredCountries.sort((a, b) => {
    const nameA = a.countryName?.toLowerCase() || "";
    const nameB = b.countryName?.toLowerCase() || "";
    if (sortOrder === "asc") return nameA.localeCompare(nameB);
    return nameB.localeCompare(nameA);
  });

  // Show 8 countries by default; show all matching when filtering/searching
  const isFiltering = search.trim() !== "" || filter !== "all";
  const displayedCountries = isFiltering
    ? filteredCountries
    : filteredCountries.slice(0, 8);

  return (
    <section className="country-section container">
      <SearchFilter
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />

      {displayedCountries.length === 0 ? (
        <h3 style={{ textAlign: "center", marginTop: "2rem" }}>
          No countries found.
        </h3>
      ) : (
        <ul className="grid grid-four-cols">
          {displayedCountries.map((curCountry) => (
            <CountryCard country={curCountry} key={curCountry.id} />
          ))}
        </ul>
      )}
    </section>
  );
};
