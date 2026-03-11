import { useEffect, useState } from "react";
import Current from "./Current/Current";
import styles from "./WeatherDashboard.module.css";
import Daily from "./Daily/Daily";
import Hourly from "./Hourly/Hourly";

export default function WeatherDashboard({ weatherData,onShowError ,units}) {
  const [location, setLocation] = useState(null);

  useEffect(() => {
    
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        fetch(
          `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`,
        )
          .then((req) => req.json())
          .then((res) => {
            setLocation({ lat, lon, name: res.city, country: res.countryName });
          });
      },
      () =>
        setLocation({
          lat: 30.0625,
          lon: 31.25,
          name: "Cairo",
          country: "Egypt",
        }),
    );
  }, []);

  return (
    <section className={styles.container}>
      <div className={styles.left}>
        <Current weatherData={weatherData} location={location} onShowError={onShowError} units={units}/>
        <Daily weatherData={weatherData} location={location} onShowError={onShowError}  units={units}/>
      </div>
      <div className={styles.right}>
        <Hourly weatherData={weatherData} location={location} onShowError={onShowError}  units={units}/>
      </div>
    </section>
  );
}
