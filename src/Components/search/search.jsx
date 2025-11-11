import { useState } from "react";
import { AsyncPaginate } from "react-select-async-paginate";
import { GEO_API_URL, geoApiOptions } from "../api";

const Search = ({ onSearchChange }) => {
  const [search, setSearch] = useState(null);

  const handleOnChange = (searchData) => {
    setSearch(searchData);
    onSearchChange(searchData);
  };

  const loadOptions = async (inputValue) => {
    try {
      const response = await fetch(
        `https://wft-geo-db.p.rapidapi.com/v1/geo/cities?minPopulation=1000000&namePrefix=${inputValue}`,
        {
          method: "GET",
          headers: {
            "X-RapidAPI-Key": "235e291820msh1f01a3848f1b552p101a4ajsn0147034f3840",
            "X-RapidAPI-Host": "wft-geo-db.p.rapidapi.com",
          },
        }
      );

      const result = await response.json();
      return {
        options: result.data.map((city) => ({
          value: `${city.latitude} ${city.longitude}`,
          label: `${city.name}, ${city.countryCode}`,
        })),
      };
    } catch (error) {
      console.error(error);
      return { options: [] };
    }
  };

  return (
    <div className="flex justify-center items-center w-full mt-10 mb-6">
      <div className="w-full max-w-md bg-gradient-to-br from-blue-500 via-sky-400 to-blue-600 rounded-2xl shadow-lg p-[2px]">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
          <AsyncPaginate
            placeholder="🔍 Search for a city..."
            debounceTimeout={600}
            value={search}
            onChange={handleOnChange}
            loadOptions={loadOptions}
            className="text-gray-800 font-medium"
          />
        </div>
      </div>
    </div>
  );
};

export default Search;
