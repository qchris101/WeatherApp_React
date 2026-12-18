const API_KEY = import.meta.env.WEATHER_API_KEY;
async function getWeather() {
    const res = await fetch(`https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=London`);
    const data = await res.json();
    return data;
}
export default getWeather;

