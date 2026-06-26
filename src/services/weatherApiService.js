const axios = require("axios");

async function getWeatherFromWeatherApi(city) {

    const response = await axios.get(
        "https://api.weatherapi.com/v1/current.json",
        {
            params: {
                key: process.env.WEATHERAPI_KEY,
                q: city
            }
        }
    );

    return {
        source: "WeatherAPI",
        city: response.data.location.name,
        country: response.data.location.country,
        temperature: response.data.current.temp_c,
        unit: "C"
    };
}

module.exports = {
    getWeatherFromWeatherApi
};