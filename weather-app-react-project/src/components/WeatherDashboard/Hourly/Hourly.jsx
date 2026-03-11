import { useMemo, useState } from "react";
import { useFetch } from "../../../hooks/useFetch";
import styles from "./Hourly.module.css";
import { getHourlyWeather } from "../../../services/weatherApi";
import { weatherMap } from "../weatherIcons";
import { useMenu } from "../../../hooks/useMenu";
import { useDropdown } from "../../../hooks/useDropdown";
import { rod } from "../../../utils/ran";

export default function Hourly({ weatherData, location ,onShowError ,units}) {
  const { show, toggleMenu ,close} = useMenu();
  const { data, loading, error } = useFetch(
    useMemo(
      () =>{
          return location?getHourlyWeather(
            weatherData?.lat || location?.lat,
            weatherData?.lon || location?.lon,
            units
          ):{}

      }
        ,
      [weatherData, location,units],
    ),
    {},
  );

  const {dropdown}=useDropdown(close);
  if(error)onShowError()

  const [curDay, setcurDay] = useState(0);

  const { hourly: hourlyData } = data;
  const temp = [];
  for (let i = 0; i < 8; i++) {
    temp.push(<div key={i}></div>);
  }

  const cont = [];
  const actData = {};
  const days = [];
  if (hourlyData) {
    for (let i = 0; i < 7; i++) {
      days.push(
        new Date(hourlyData.time[24 * i]).toLocaleDateString("en-US", {
          weekday: "long",
        }),
      );
      actData[days[i]] = [];
      for (let j = 0; j < 24; j++) {
        const ind = j + 24 * i;
        actData[days[i]].push({
          temp: hourlyData.temperature_2m[ind],
          hour: new Date(hourlyData.time[ind]).toLocaleTimeString("en-US", {
            hour: "numeric",
            hour12: true,
          }),
          icon: weatherMap[hourlyData.weathercode[ind]],
        });
      }
    }
    for (let i = 0; i < 24; i++) {
      cont.push(
        <div key={actData[days[curDay]][i].hour}>
          <img
            src={actData[days[curDay]][i].icon.icon}
            alt={actData[days[curDay]][i].icon.label}
          />
          <p>{actData[days[curDay]][i].hour}</p>
          <p>{rod(actData[days[curDay]][i].temp)}°</p>
        </div>,
      );
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.head}>
        <p>Hourly forecast</p>
        <div className={styles.menu} ref={dropdown}>
          <button
            onClick={() => {
              !(loading || !location) && toggleMenu();
            }}
          >
            {loading || !location ? "-" : days[curDay]}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="13"
              height="8"
              fill="none"
              viewBox="0 0 13 8"
            >
              <path
                fill="#fff"
                d="M6.309 7.484 1.105 2.316c-.175-.14-.175-.421 0-.597l.704-.668a.405.405 0 0 1 .597 0l4.219 4.148 4.184-4.148c.175-.176.457-.176.597 0l.703.668c.176.176.176.457 0 .597L6.906 7.484a.405.405 0 0 1-.597 0Z"
              />
            </svg>
          </button>
          {show && (
            <div className={styles.days}>
              {days.map((day, i) => {
                return (
                  <button
                    className={curDay === i ? styles.activeDay : ""}
                    key={day}
                    onClick={() => {
                      setcurDay(i);
                      toggleMenu();
                    }}
                  >
                    {day}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
      <div className={styles.hourlyContainer}>
        {loading || !location ? temp : cont}
      </div>
    </div>
  );
}
