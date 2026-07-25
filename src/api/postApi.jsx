import countryData from "./countryData.json";

export const getCountryData = () => {
  return Promise.resolve({
    status: 200,
    data: countryData,
  });
};

export const getCountryIndData = (name) => {
  if (!name) return Promise.resolve({ status: 400, data: [] });

  const searchName = decodeURIComponent(name).trim().toLowerCase();

  const singleCountry = countryData.filter((c) => {
    // Match against c.countryName
    return c.countryName?.toLowerCase() === searchName;
  });

  return Promise.resolve({
    status: 200,
    data: singleCountry,
  });
};
