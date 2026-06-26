require("dotenv").config();

const express = require("express");
const { getWeatherFromOpenMeteo } = require("./services/openMeteoService");
const { getWeatherFromWeatherApi } = require("./services/weatherApiService");
const { getWeatherFromOpenWeather } = require("./services/openWeatherService");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Weather Aggregator API działa!");
});

app.get("/weather", async (req, res) => {
    const city = req.query.city;

    if (!city) {
        return res.status(400).json({
            error: "Podaj miasto, np. /weather?city=Warsaw"
        });
    }

    try {
        const results = await Promise.allSettled([
            getWeatherFromOpenMeteo(city),
            getWeatherFromWeatherApi(city),
            getWeatherFromOpenWeather(city)
        ]);

        const successfulResults = results
            .filter(result => result.status === "fulfilled")
            .map(result => result.value);

        if (successfulResults.length === 0) {
            return res.status(500).json({
                error: "Nie udało się pobrać pogody z żadnego źródła"
            });
        }

        const sum = successfulResults.reduce((acc, item) => {
            return acc + item.temperature;
        }, 0);

        const averageTemperature = sum / successfulResults.length;

        res.json({
            searchedCity: city,
            sources: successfulResults,
            sourcesCount: successfulResults.length,
            averageTemperature: Number(averageTemperature.toFixed(1)),
            unit: "C"
        });

    } catch (error) {
        res.status(500).json({
            error: "Wystąpił błąd serwera",
            details: error.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`Serwer uruchomiony na porcie ${PORT}`);
});