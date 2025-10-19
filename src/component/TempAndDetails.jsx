import React from "react";
import { FaTemperatureHigh, FaThermometerEmpty } from "react-icons/fa";
import { WiHumidity } from "react-icons/wi";
import { FiWind } from "react-icons/fi";
import { BiSolidDropletHalf } from "react-icons/bi";
import { GiSunrise, GiSunset } from "react-icons/gi";
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";

const TempAndDetails = ({
  weather: {
    humidity,
    speed,
    sunrise,
    sunset,
    temp_max,
    temp_min,
    details,
    icon,
    temp,
  },
  units,
  isRain,
}) => {
  const VerticalDetails = [
    {
      id: 1,
      Icon: FaThermometerEmpty,
      title: "Real Feet ",
      value: `${Number(temp).toFixed()}°${units === "metric" ? "C" : "F"}`,
    },
    {
      id: 2,
      Icon: BiSolidDropletHalf,
      title: "Humidity",
      value: `${humidity} %`,
    },
    {
      id: 3,
      Icon: FiWind,
      title: " Wind",
      value: `${Number(speed).toFixed()} ${
        units === "metric" ? "km/hr" : "m/s"
      }`,
    },
  ];
  const HorizontalDetails = [
    {
      id: 1,
      Icon: GiSunrise,
      title: "Sunrise ",
      value: `${sunrise} `,
    },
    {
      id: 2,
      Icon: GiSunset,
      title: "Sunset",
      value: `${sunset} `,
    },
    {
      id: 3,
      Icon: MdKeyboardArrowUp,
      title: " High",
      value: `${Number(temp_max).toFixed()}°${units === "metric" ? "C" : "F"}`,
    },
    {
      id: 4,
      Icon: MdKeyboardArrowDown,
      title: " Low",
      value: `${Number(temp_min).toFixed()}°${units === "metric" ? "C" : "F"}`,
    },
  ];
  const arr = {
    "01d": "/sun.webp",
    "01n": "/moon1.png",
    "50n": "/haze.jpg",
  };
  return (
    <>
      <div className="flex justify-center text-blue-300 text-lg font-normal mt-3 font-[Geometric] ">
        {details}
      </div>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center-safe items-center  sm:my-10 my-5    sm:mx-5 ">
        <div>
          <img
            src={icon}
            alt="Bright orange sun icon representing clear weather, displayed above weather details in a clean, modern interface"
            className="bg-black/20 rounded-2xl sm:block hidden  "
          />
        </div>
        <div className="text-[3rem] font-[Geometric] font-bold sm:text-[5rem] py-10 sm:py-1 ">
          
          {temp ? `${Number(temp).toFixed(0)}°` : "--°"}
          {units === "metric" ? "C" : "F"}
        </div>

        <div className="flex flex-col font-light font-[Geometric] text-sm bg-white/1 backdrop-blur-[1px] sm:text-lg ">
          {VerticalDetails.map(({ id, Icon, title, value }) => (
            <div key={id} className="flex gap-3 my-2 font-medium">
              <Icon size={18} className="my-1 font-bold" />
              {`${title}:`}
              <span className="font-bold">{value}</span>
            </div>
          ))}
        </div>
      </div>
      <div
        className={`flex flex-col font-medium items-center  sm:justify-center space-y-4 space-x-4 my-6 font-[Geometric] text-sm sm:text-lg sm:flex-row sm:space-y-0  md:space-x-17`}
      >
        {HorizontalDetails.map(({ id, Icon, title, value }) => (
          <div
            key={id}
            className={`flex gap-2 ${
              isRain ? "bg-black/30 backdrop-blur-[4px]" : ""
            }`}
          >
            <Icon size={23} className=" font-extrabold" />
            {`${title}:`}
            <span className="font-bold">{value}</span>
          </div>
        ))}
      </div>
    </>
  );
};

export default TempAndDetails;
