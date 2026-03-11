import sunny from '../../assets/images/icon-sunny.webp';
import partlyCloudy from '../../assets/images/icon-partly-cloudy.webp';
import overcast from '../../assets/images/icon-overcast.webp';
import fog from '../../assets/images/icon-fog.webp';
import drizzle from '../../assets/images/icon-drizzle.webp';
import rain from '../../assets/images/icon-rain.webp';
import snow from '../../assets/images/icon-snow.webp';
import storm from '../../assets/images/icon-storm.webp';

export const weatherMap = {
  // Clear / Clouds
  0: { icon: sunny, label: "Clear sky" },
  1: { icon: sunny, label: "Mainly clear" },
  2: { icon: partlyCloudy, label: "Partly cloudy" },
  3: { icon: overcast, label: "Overcast" },

  // Fog
  45: { icon: fog, label: "Fog" },
  48: { icon: fog, label: "Depositing rime fog" },

  // Drizzle
  51: { icon: drizzle, label: "Light drizzle" },
  53: { icon: drizzle, label: "Moderate drizzle" },
  55: { icon: drizzle, label: "Heavy drizzle" },

  // Freezing drizzle
  56: { icon: drizzle, label: "Light freezing drizzle" },
  57: { icon: drizzle, label: "Heavy freezing drizzle" },

  // Rain
  61: { icon: rain, label: "Light rain" },
  63: { icon: rain, label: "Moderate rain" },
  65: { icon: rain, label: "Heavy rain" },

  // Freezing rain
  66: { icon: rain, label: "Light freezing rain" },
  67: { icon: rain, label: "Heavy freezing rain" },

  // Snow
  71: { icon: snow, label: "Light snow" },
  73: { icon: snow, label: "Moderate snow" },
  75: { icon: snow, label: "Heavy snow" },

  // Snow grains
  77: { icon: snow, label: "Snow grains" },

  // Rain showers
  80: { icon: rain, label: "Light rain showers" },
  81: { icon: rain, label: "Moderate rain showers" },
  82: { icon: rain, label: "Violent rain showers" },

  // Snow showers
  85: { icon: snow, label: "Light snow showers" },
  86: { icon: snow, label: "Heavy snow showers" },

  // Thunderstorm
  95: { icon: storm, label: "Thunderstorm" },
  96: { icon: storm, label: "Thunderstorm with slight hail" },
  99: { icon: storm, label: "Thunderstorm with heavy hail" },
};