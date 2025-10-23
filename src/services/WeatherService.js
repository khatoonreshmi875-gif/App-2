import { DateTime } from "luxon";

const API_key = "17d9590c194f73aed5898f4aeccc5a34";
const BaseURL = " https://api.openweathermap.org/data/2.5/";
const getWeatherData = async (infoType, searchParams) => {
  const url = new URL(BaseURL + infoType);
  url.search = new URLSearchParams({ ...searchParams, appid: API_key });

  const response = await fetch(url);
  const data = await response.json();
  return data;
};
const iconUrlFromCode = (icon) =>
  `http://openweathermap.org/img/wn/${icon}@2x.png`;

const formatLocalTime = (
  secs,
  offset,
  format = "cccc,dd LLL yyyy' | 'hh:mm a"
) => {
  return DateTime.fromSeconds(secs + offset + 360, { zone: "utc" }).toFormat(
    format
  );
};
const formatCurrrent = (data) => {
  const {
    coord: { lat, lon },
    main: { temp, feels_like, temp_min, temp_max, humidity },
    name,
    dt,
    sys: { country, sunrise, sunset },
    weather,
    wind: { speed },
    timezone,
  } = data;
  const { main: details, icon } = weather[0];
  const formattedLocalTime = formatLocalTime(dt, timezone);
  return {
    lat,
    lon,
    temp,
    feels_like,
    temp_min,
    temp_max,
    humidity,
    name,
    country,
    local_time: formattedLocalTime,
    sunrise: formatLocalTime(sunrise, timezone, "hh:mm a"),
    sunset: formatLocalTime(sunset, timezone, "hh:mm a"),
    speed,
    details,
    icon: iconUrlFromCode(icon),
    formattedLocalTime,
    dt,
    timezone,
  };
};
const formatForecastweather = (secs, offset, data) => {
  if (!Array.isArray(data)) return { hourly: [] };
  const hourly = data
    .filter((f) => f.dt > secs)
    .slice(0, 5)
    .map((f) => ({
      temp: f.main.temp,
      title: formatLocalTime(f.dt, offset, "hh:mm a"),
      icon: iconUrlFromCode(f.weather[0].icon),
      data: f.dt_txt,
    }));
  const daily = data
    .filter((f) => f.dt_txt.slice(-8) === "00:00:00")
    .map((f) => ({
      max_temp: f.main.temp_max,
      min_temp: f.main.temp_min,
      title: formatLocalTime(f.dt, offset, "cccc"),
      icon: iconUrlFromCode(f.weather[0].icon),
      data: f.dt_txt,
    }));
  return { hourly, daily };
};
// const getFormatWeatherData = async (searchParams) => {
//   const formattedCurrentWeather = await getWeatherData(
//     "weather",
//     searchParams
//   ).then(formatCurrrent);
//   return { ...formattedCurrentWeather };
// };
const getFormatWeatherData = async (searchParams) => {
  const rawData = await getWeatherData("weather", searchParams);
  const formattedCurrentWeather = formatCurrrent(rawData);
  const { lat, lon, timezone, dt } = formattedCurrentWeather;
  const formatttedForecastWeather = await getWeatherData("forecast", {
    lat,
    lon,
    units: searchParams.units,
  }).then((d) => {
    return formatForecastweather(dt, timezone, d?.list);
  });

  return { ...formattedCurrentWeather, ...formatttedForecastWeather };
  // const formatLocalTime=(secs,zone,format="cccc,dd LLL yyyy' | Localtime :' hh:mm a")=DateTime.fromSeconds(secs).setZone(zone).toFormat(format)
};

export default getFormatWeatherData;
