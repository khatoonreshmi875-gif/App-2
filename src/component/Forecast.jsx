import React from "react";

const Forecast = ({ title, data, units }) => {
  return (
    <div>
      <div className="flex items-center sm:justify-start  uppercase font-medium  justify-center ">
        {title}
      </div>
      <hr className="my-1 text-black" />
      <div className="overflow-x-auto whitespace-nowrap scroll-smooth [&::-webkit-scrollbar]:hidden scrollbar-none">
        <div className="flex sm:justify-between items-center w-full justify-between sm:pb-0 pb-4">
          {data?.map((d, index) => (
            <div
              key={index}
              className="flex flex-col items-center  flex-shrink-0 w-1/4 sm:w-auto  "
            >
              <p className="font-[Geometric] font-medium sm:text-xl text-sm">
                {d.title}
              </p>
              <img
                src={d.icon}
                alt="weather icons"
                className="w-12 sm:w-20 my-1"
              />
              <p className="font-[Geometric] font-medium sm:text-xl text-sm">
                {d.temp ? `${Number(d.temp).toFixed(0)}°` : ""}
                {d.max_temp && d.min_temp
                  ? `${Number(d.max_temp).toFixed(0)}°`
                   
                  : ""}

                {units === "metric" ? "C" : "F"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Forecast;
