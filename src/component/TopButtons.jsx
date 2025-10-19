import React, { useState } from "react";
import { MdOutlineMenu } from "react-icons/md";
import { FaXmark } from "react-icons/fa6";

const TopButtons = ({ setquery, isNight }) => {
  const cities = [
    {
      id: 1,
      name: "London",
    },
    {
      id: 2,
      name: "Sydney",
    },
    {
      id: 3,
      name: "Paris",
    },
    {
      id: 4,
      name: "Tokyo",
    },
    {
      id: 5,
      name: "Toronto",
    },
  ];
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div className="sm:hidden" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <MdOutlineMenu /> : <FaXmark />}
      </div>
      <div
        className={` sm:flex  justify-between  font-bold px-4 pt-4 font-serif    sm:flex-row ${
          isOpen ? "hidden" : "flex  flex-col bg-white/20 sm:bg-transparent "
        } `}
      >
        {cities.map((city) => (
          <button
            className={`hover:bg-white/20 rounded-sm px-2 transition ease-in text-xl `}
            onClick={() => setquery({ q: city.name })}
            key={city.id}
          >
            {city.name}
          </button>
        ))}
      </div>
    </>
  );
};

export default TopButtons;
