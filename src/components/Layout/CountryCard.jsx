import { NavLink } from "react-router-dom";

export const CountryCard = ({ country }) => {
  if (!country) return null;

  const { countryName, capital, population, flags } = country;

  // 1. Map country names to 2-letter country codes
  const countryCodes = {
    Nepal: "np",
    Egypt: "eg",
    Australia: "au",
    Brazil: "br",
    France: "fr",
    Russia: "ru",
    China: "cn",
    India: "in",
    Japan: "jp",
Germany: "de",
Canada: "ca",
Italy: "it",
Spain: "es",
Mexico: "mx",
"South Korea": "kr",
"United Kingdom": "gb",
"United States": "us",
"South Africa": "za",
Argentina: "ar",
"Saudi Arabia": "sa",
Thailand: "th",
Turkey: "tr",
"New Zealand": "nz",
    
  };

  const code = countryCodes[countryName]?.toLowerCase();

  // 2. DEFINE flagSrc (This fixes the ReferenceError!)
  const flagSrc =
    flags?.svg ||
    flags?.png ||
    (code ? `https://flagcdn.com/w160/${code}.png` : null);

  return (
    <li className="country-card card">
      <div className="container-card bg-white-box">
        {/* Render Flag Image */}
        {flagSrc ? (
          <img src={flagSrc} alt={`${countryName} flag`} className="flag" />
        ) : (
          <div className="no-flag">🏳️ No Flag</div>
        )}

        <div className="countryInfo">
          <p className="card-title">{countryName}</p>
          <p>
            <span className="card-description">Population:</span>{" "}
            {population ? population.toLocaleString() : "N/A"}
          </p>
          <p>
            <span className="card-description">Capital:</span>{" "}
            {capital || "N/A"}
          </p>

          <NavLink to={`/country/${encodeURIComponent(countryName)}`}>
            <button>Read More</button>
          </NavLink>
        </div>
      </div>
    </li>
  );
};
