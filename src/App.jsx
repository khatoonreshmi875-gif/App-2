import { useEffect, useState } from "react";
import Forecast from "./component/Forecast";
import Input from "./component/Input";
import TempAndDetails from "./component/TempAndDetails";
import TimeAndLocation from "./component/TimeAndLocation";
import TopButtons from "./component/TopButtons";
import getWeatherData from "./services/WeatherService";
import toast from "react-hot-toast";

function App() {
  const [query, setquery] = useState({ q: "kolkata" });
  const [units, setUnits] = useState("metric");
  const [weather, setWeather] = useState(null);

  const getWeather = async () => {
    const res = await getWeatherData({ ...query, units });

    setWeather(res);
    console.log(res);
  };
  useEffect(() => {
    getWeather();
  }, [query, units]);
  useEffect(() => {
    const msg = query.q ? query.q : "current location";
    toast(`Fetching weather data for ${msg}`);
  }, []);

  const iconCode = weather?.icon?.match(/\/(\w{3})@/)?.[1] || "";

  const nightIcons = [
    "01n",
    "02n",
    "03n",
    "04n",
    "09n",
    "10n",
    "11n",
    "30n",
    "50n",
  ];
  const isNight = nightIcons.includes(iconCode);
  const rainIcons = ["09d", "09n", "10d", "10n"];
  const isRain = rainIcons.includes(iconCode);
  const threshold = units === "metric" ? 20 : 60;
  const threshold1 = units === "metric" ? 40 : 104;
  const currentTimeStr = weather?.formattedLocalTime?.includes("Local time :")
    ? weather.formattedLocalTime.split("Local time :")[1].trim()
    : null;

  const sunsetTimeStr = weather?.sunset?.trim();

  function toMinutes(timeStr) {
    if (!timeStr) return 0;
    let [time, modifier] = timeStr.split(" ");
    let [hour, min] = time.split(" : ").map(Number);
    if ((modifier === "PM", hour !== 12)) hour += 12;
    if ((modifier === "AM", hour === 12)) hour === 0;
    return hour * 60 + min;
  }
  const currentMinutes = toMinutes(currentTimeStr);
  const sunsetMinutes = toMinutes(sunsetTimeStr);
  const isSunsetWindow =
    currentMinutes > sunsetMinutes && currentMinutes <= sunsetMinutes + 60;

  function formatBackground() {
    const rainIcons = ["09d", "09n", "10d", "10n"];
    const isRain = rainIcons.includes(iconCode);
    const thunderstormIcons = ["11d", "11n"];
    const isThunderstorm = thunderstormIcons.includes(iconCode);

    if (isThunderstorm) {
      return "/thunderstorm.jpg";
    }

    if (isRain) {
      return "/rain.jpeg";
    }
    if (isSunsetWindow) {
      return "/even.jpg";
    }
    if (isNight) {
      return "/night.webp";
    }

    if (weather.temp <= threshold) {
      return "/cooler.webp"; // cooler weather image
    }

    if (weather.temp <= threshold1) {
      return "/hot.webp"; // cooler weather image
    }

    return "/hot.jpg"; // warmer weather image
  }

  return (
    <>
      <div
        style={{
          backgroundImage: weather ? `url(${formatBackground()})` : undefined,
        }}
        className={` h-fit overflow-hidden mb-0 pb-0
          
          text-black bg-cover  ${isNight ? "text-white" : "text-black"}`}
      >
        <div
          className={` ${
            isRain
              ? "bg-black/70 to-black backdrop-blur-[3px] "
              : isNight
              ? "bg-black/30 backdrop-blur-[3px]"
              : "bg-gradient-to-r from-blue-200/20 to-blue-600/20 backdrop-blur-[3px"
          }`}
        >
          <TopButtons setquery={setquery} />

          <Input setquery={setquery} setUnits={setUnits} isNight={isNight} />
        </div>
        {weather && (
          <>
            <div className={` bg-white/1 backdrop-blur-[1px] `}>
              <TimeAndLocation weather={weather} />
              <TempAndDetails weather={weather} units={units} isRain={isRain} />
            </div>
            <div
              className={`  rounded-2xl pt-3 ${
                isRain
                  ? " bg-black/60  to-black backdrop-blur-[3px] "
                  : isNight
                  ? "bg-black/30 backdrop-blur-[2px]"
                  : threshold
                  ? "bg-gradient-to-r from-blue-200/20 to-blue-600/20 backdrop-blur-[3px] "
                  : ""
              }
            
              } `}
            >
              <Forecast
                title="3 hour step forecast"
                data={weather.hourly}
                units={units}
              />
              <Forecast
                title=" Daily forecast"
                data={weather.daily}
                units={units}
              />
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default App;
