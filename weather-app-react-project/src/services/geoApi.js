export async function searchCity(city) {
  const req = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=5&language=en&format=json`,
  );
  if (!req.ok) {
    throw new Error("could not fetch locations");
  }
  return req.json();
}
