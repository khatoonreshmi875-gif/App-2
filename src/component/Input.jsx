import React, { useState } from "react";
import { DiCreativecommons } from "react-icons/di";
import { IoSearchOutline } from "react-icons/io5";
import { MdMyLocation } from "react-icons/md";
import { useGeolocated } from "react-geolocated";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const Input = ({ setquery, setUnits, isNight, query }) => {
  const [city, setcity] = useState("");
  const [location, setlocation] = useState(false);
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

  return (
    <div className="flex flex-row justify-center w-full ">
      <div className="flex flex-row justify-center my-4 items-center sm:gap-2 gap-1 w-3/4 sm:pl-6 pl-2">
        <input
          type="text"
          placeholder="search by city...."
          className={` rounded-lg p-1 focus:outline-none lowercase placeholder:lowercase w-full ${
            isNight
              ? "bg-gradient-to-bl from-black to-blue-900 text-white placeholder-gray-400 focus:ring-3  focus:ring-white border-gray-500 border-1"
              : "bg-white text-black placeholder-black focus:ring-1 focus:ring-black"
          }`}
          value={city}
          onChange={(e) => setcity(e.target.value)}
        />
        <IoSearchOutline
          className="cursor-pointer transition ease-out hover:scale-125 text-xl "
          onClick={handleSearchclick}
        />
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
