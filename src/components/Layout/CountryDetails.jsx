import { useEffect, useState, useTransition } from "react";
import { NavLink, useParams } from "react-router-dom";
import { getCountryIndData } from "../../api/postApi";
import { Loader } from "../UI/Loader";

export const CountryDetails = () => {
  const { id } = useParams();
  const [isPending, startTransition] = useTransition();
  const [country, setCountry] = useState(null);

  useEffect(() => {
    startTransition(async () => {
      try {
        const res = await getCountryIndData(id);
        if (res?.status === 200 && res?.data) {
          // Handles array responses and single object responses safely
          const targetName = decodeURIComponent(id).toLowerCase();
          const data = Array.isArray(res.data)
            ? res.data.find(
                (item) => item.countryName?.toLowerCase() === targetName
              ) || res.data[0]
            : res.data;

          setCountry(data);
        }
      } catch (error) {
        console.error("Error fetching country details:", error);
      }
    });
  }, [id]);

  if (isPending || !country) return <Loader />;

  // Safely extract flag URL
  const flagSrc = country.flags?.svg || country.flags?.png;

  return (
    <section className="card country-details-card container">
      <div className="container-card bg-white-box">
        <div className="country-image grid grid-two-cols">
          {/* Flag Display */}
          {flagSrc ? (
            <img
              src={flagSrc}
              alt={country.flags?.alt || `${country.countryName} flag`}
              className="flag-details"
              style={{
                width: "100%",
                maxHeight: "300px",
                objectFit: "contain",
              }}
            />
          ) : (
            <div className="no-flag">🏳️ No Flag Available</div>
          )}

          <div className="country-content">
            <h2 className="card-title">{country.countryName}</h2>

            <div className="infoContainer">
              <p>
                <span className="card-description">Capital:</span>{" "}
                {country.capital || "N/A"}
              </p>
              <p>
                <span className="card-description">Population:</span>{" "}
                {typeof country.population === "number"
                  ? country.population.toLocaleString()
                  : country.population}
              </p>
              <p>
                <span className="card-description">Region:</span>{" "}
                {country.region || "N/A"}
              </p>
              <p>
                <span className="card-description">Interesting Fact:</span>{" "}
                {country.interestingFact}
              </p>
            </div>

            <NavLink to="/country">
              <button className="btn" style={{ marginTop: "1.5rem" }}>
                Go Back
              </button>
            </NavLink>
          </div>
        </div>
      </div>
    </section>
  );
};
