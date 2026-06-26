const axios = require("axios");

async function getWeatherFromOpenWeather(city) {
    const response = await axios.get(
        "https://api.openweathermap.org/data/2.5/weather",
        {
            params: {
                q: city,
                appid: process.env.OPENWEATHER_API_KEY,
                units: "metric",
                lang: "pl"
            }
        }
    );

    return {
        source: "OpenWeatherMap",
        city: response.data.name,
        country: response.data.sys.country,
        temperature: response.data.main.temp,
        unit: "C"
    };
}

module.exports = {
    getWeatherFromOpenWeather
};