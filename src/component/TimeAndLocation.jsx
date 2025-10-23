import React from "react";

const TimeAndLocation = ({
  weather: { formattedLocalTime, name, country },
}) => {
  return (
    <div>
      <div className="flex items-center justify-center my-6">
        <p className=" sm:text-xl sm:font-normal text-base ">
          {formattedLocalTime}
        </p>
      </div>
      <div className="flex items-center justify-center font-bold  text-2xl font-serif ">
        <p>
          {name}, {country}
        </p>
      </div>
    </div>
  );
};

export default TimeAndLocation;
