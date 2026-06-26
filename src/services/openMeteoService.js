const axios = require("axios");

async function getWeatherFromOpenMeteo(city) {
    const geoUrl = "https://geocoding-api.open-meteo.com/v1/search";

    const geoResponse = await axios.get(geoUrl, {
        params: {
            name: city,
            count: 1,
            language: "pl",
            format: "json"
        }
    });

    if (!geoResponse.data.results || geoResponse.data.results.length === 0) {
        throw new Error("Nie znaleziono miasta");
    }

    const location = geoResponse.data.results[0];

    const weatherUrl = "https://api.open-meteo.com/v1/forecast";

    const weatherResponse = await axios.get(weatherUrl, {
        params: {
            latitude: location.latitude,
            longitude: location.longitude,
            current_weather: true
        }
    });

    return {
        source: "Open-Meteo",
        city: location.name,
        country: location.country,
        temperature: weatherResponse.data.current_weather.temperature,
        unit: "C"
    };
}

module.exports = {
    getWeatherFromOpenMeteo
};