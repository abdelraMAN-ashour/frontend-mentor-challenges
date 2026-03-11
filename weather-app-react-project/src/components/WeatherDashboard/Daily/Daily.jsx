import { useMemo } from "react";
import { useFetch } from "../../../hooks/useFetch";
import { getDailyWeather } from "../../../services/weatherApi";
import styles from "./Daily.module.css";
import { weatherMap } from "../weatherIcons";
import { rod } from "../../../utils/ran";

export default function Daily({ weatherData, location,onShowError ,units}) {
  const { data, loading, error } = useFetch(
    useMemo(
      () =>{
        return location && getDailyWeather(
          weatherData?.lat || location?.lat,
          weatherData?.lon || location?.lon,
          units
        )
        
      }
        ,
      [weatherData, location,units],
    ),
    {},
  );

  if(error)onShowError()


  const { daily: dailyData } = data||{};

  const contLoad = [];
  for (let i = 0; i < 7; i++) {
    contLoad.push(<div className={styles.card} key={i}></div>);
  }
  const cont = [];
  if (dailyData) {
    for (let i = 0; i < 7; i++) {
      const day = new Date(dailyData.time[i]).toLocaleDateString("en-US", {
        weekday: "short",
      });
      cont.push(
        <div className={styles.card} key={i}>
          <p>{day}</p>
          <img
            src={weatherMap[dailyData.weather_code[i]].icon}
            alt={weatherMap[dailyData.weather_code[i]].label}
          />
          <div className={styles.dayTemp}>
            <p>{rod(dailyData.temperature_2m_max[i])}°</p>
            <p>{rod(dailyData.temperature_2m_min[i])}°</p>
          </div>
        </div>,
      );
    }
  }

  return (
    <div className={styles.container}>
      <h3>Daily forecast</h3>
      <div className={styles.daysContainer}>
        {loading || !location ? contLoad : cont}
      </div>
    </div>
  );
}
