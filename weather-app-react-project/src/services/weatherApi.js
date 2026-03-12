export async function getCurrentWeather(lat, lon ,units) {
  const req = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat || 0}&longitude=${lon || 0}&current=weather_code,temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m&hourly=precipitation&temperature_unit=${units.temp}&wind_speed_unit=${units.windSpeed}&precipitation_unit=${units.precip}&timezone=auto`,
  );
  if (!req.ok) {
    throw new Error("could not fetch current weather");
  }
  return req.json();
}

export async function getDailyWeather(lat, lon ,units) {
  const req = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat || 0}&longitude=${lon || 0}&daily=temperature_2m_max,temperature_2m_min,weather_code&temperature_unit=${units.temp}&timezone=auto`,
  );
  if (!req.ok) {
    throw new Error("could not fetch daily weather");
  }
  return req.json();
}

export async function getHourlyWeather(lat, lon,units) {
  const req = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat||0}&longitude=${lon||0}&hourly=temperature_2m,weathercode&temperature_unit=${units.temp}&timezone=auto`,
  );
  if (!req.ok) {
    throw new Error("could not fetch hourly weather");
  }
  return req.json();
}