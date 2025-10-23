import React, { use, useEffect, useMemo, useState } from "react";
import debounce from "lodash.debounce";

import { IoSearchOutline } from "react-icons/io5";
import { MdMyLocation } from "react-icons/md";
import { useGeolocated } from "react-geolocated";

const Input = ({ setquery, setUnits, isNight, query, isRain }) => {
  const [city, setcity] = useState("");
  const [location, setlocation] = useState(false);
  const [suggestion, setsuggestion] = useState([]);
  const [justSelected, setJustSelected] = useState(false);

  const handleSearchclick = () => {
    if (city !== "") setquery({ q: city });
  };

  const { coords, isGeolocationAvailable, isGeolocationEnabled } =
    useGeolocated();

  const handleLocation = () => {
    if (!isGeolocationAvailable) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    if (!isGeolocationEnabled) {
      alert("Please enable location access.");
      return;
    }

    if (coords) {
      setquery({ lat: coords.latitude, lon: coords.longitude });
    }
    setlocation(() => !location);
  };
  useEffect(() => {
    const fetchApi = async () => {
      if (justSelected) {
        handleSearchclick();
        setJustSelected(false);
        setsuggestion([])
        return;
      }
      if (city.length > 0) {
        const response = await fetch(
          `https://wft-geo-db.p.rapidapi.com/v1/geo/cities?namePrefix=${city}`,
          {
            method: "GET",
            headers: {
              "x-rapidapi-host": "wft-geo-db.p.rapidapi.com",
              "x-rapidapi-key":
                "6753a21ff6mshb23d94bb6cfd4dap16b7cajsn9b71619217e0",
            },
          }
        );
        let data = await response.json();
        setsuggestion(data.data);
      } else setsuggestion([]);
    };
    fetchApi();
  }, [city]);
  const debounceFetch = useMemo(
    () =>
      debounce(() => {
        fetchApi();
      }, 100),
    []
  );

  return (
    <div
      className="flex flex-row   justify-center w-full items-center
    
    "
    >
      <div className="flex flex-col w-full">
        <div className="flex flex-row   justify-center my-4 items-center sm:gap-2 gap-1 w-full sm:pl-6 pl-2 ">
          <div className="flex flex-row w-full items-center">
            <input
              type="text"
              placeholder="search by city...."
              className={` rounded-lg p-1 focus:outline-none lowercase placeholder:lowercase w-full  ${
                isNight
                  ? "bg-gradient-to-bl from-black to-blue-900 text-white placeholder-gray-400 focus:ring-3  focus:ring-white border-gray-500 border-1"
                  : "bg-white text-black placeholder-black focus:ring-1 focus:ring-black"
              }`}
              value={city}
              onChange={(e) => setcity(e.target.value)}
              onClick={handleSearchclick}
              onKeyDown={(e) => {
                e.key === "Enter" ? handleSearchclick() : null;
              }}
            />
          </div>
          <IoSearchOutline className="cursor-pointer transition ease-out hover:scale-125 text-xl relative right-9 " />
        </div>
        {suggestion?.length > 0 && (
          <div className="flex flex-col bg-gray-400 text-white p-3 space-y-2 font-[Geometric]">
            {(suggestion || []).map((location, index) => (
              <button
                key={index}
                onClick={() => {
                  setJustSelected(true);
                  setcity(location.city);
                }}
              >
                {location.city}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-row">
        <MdMyLocation
          className="cursor-pointer transition ease-out hover:scale-125 text-xl "
          onClick={handleLocation}
        />
        {location && coords && (
          <div className="mt-4 text-sm text-gray-500">
            Latitude: {coords.latitude.toFixed(4)} <br />
            Longitude: {coords.longitude.toFixed(4)}
          </div>
        )}
      </div>
      <div className="flex flex-row justify-end items-center w-1/4 sm:pr-7 pr-2">
        <button
          className="sm:text-xl font-sm text-sm transition ease-out hover:scale-125  font-medium"
          onClick={() => setUnits("metric")}
        >
          °C
        </button>
        <p className="sm:text-xl text-sm font-medium mx-1 mb-1 ">|</p>
        <button
          className="sm:text-xl text-sm font-medium  transition ease-out hover:scale-125"
          onClick={() => setUnits("imperial")}
        >
          °F
        </button>
      </div>
    </div>
  );
};

export default Input;
