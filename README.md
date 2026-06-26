# Weather Aggregator REST API

## Opis projektu

Projekt przedstawia aplikację REST API agregującą dane pogodowe z trzech różnych publicznych serwisów pogodowych. Po otrzymaniu nazwy miasta aplikacja wysyła równoległe zapytania do trzech niezależnych API, pobiera aktualne dane pogodowe, ujednolica ich format oraz oblicza średnią temperaturę.

Projekt został wykonany w technologii Node.js z wykorzystaniem frameworka Express i uruchamiany jest w kontenerze Docker.

---

## Wykorzystane technologie

* Node.js
* Express.js
* Axios
* Docker
* Docker Compose
* dotenv

---

## Wykorzystane API pogodowe

Projekt korzysta z trzech publicznych serwisów pogodowych:

* Open-Meteo
* WeatherAPI
* OpenWeatherMap

---

## Architektura projektu

Aplikacja składa się z jednego serwera REST.

```
Użytkownik
      │
      ▼
REST API (Express)
      │
      ├──────────────► Open-Meteo API
      │
      ├──────────────► WeatherAPI
      │
      └──────────────► OpenWeatherMap
                       │
                       ▼
        Ujednolicenie danych
                       │
                       ▼
        Obliczenie średniej temperatury
                       │
                       ▼
               Odpowiedź JSON
```

Każde źródło pogodowe posiada osobny moduł odpowiedzialny za pobieranie danych.

---

## Struktura projektu

```
weather-aggregator
│
├── src
│   ├── index.js
│   └── services
│       ├── openMeteoService.js
│       ├── weatherApiService.js
│       └── openWeatherService.js
│
├── .env.example
├── .gitignore
├── package.json
├── Dockerfile
├── docker-compose.yml
└── README.md
```

---

## Konfiguracja

Przed uruchomieniem projektu należy utworzyć plik `.env` na podstawie pliku `.env.example`.

Przykładowa zawartość:

```env
PORT=3000

WEATHERAPI_KEY=twoj_klucz
OPENWEATHER_API_KEY=twoj_klucz
```

---

## Instalacja

Po sklonowaniu repozytorium uruchom:

```bash
docker-compose up -d
```

Po uruchomieniu aplikacja będzie dostępna pod adresem:

```
http://localhost:3000
```

---


### Pobieranie pogody

```
GET /weather?city=Warsaw
```

Przykładowe zapytanie:

```
http://localhost:3000/weather?city=Warsaw
```

Przykładowa odpowiedź:

```json
{
  "searchedCity": "Warsaw",
  "sourcesCount": 3,
  "sources": [
    {
      "source": "Open-Meteo",
      "city": "Warszawa",
      "country": "Polska",
      "temperature": 25.3,
      "unit": "C"
    },
    {
      "source": "WeatherAPI",
      "city": "Warsaw",
      "country": "Poland",
      "temperature": 26.4,
      "unit": "C"
    },
    {
      "source": "OpenWeatherMap",
      "city": "Warsaw",
      "country": "PL",
      "temperature": 25.9,
      "unit": "C"
    }
  ],
  "averageTemperature": 25.9,
  "unit": "C"
}
```

---

## Obsługa błędów

Projekt wykorzystuje metodę `Promise.allSettled()`, dzięki czemu awaria jednego z serwisów pogodowych nie powoduje zatrzymania działania aplikacji. Jeżeli przynajmniej jedno API zwróci poprawne dane, średnia temperatura zostanie obliczona na podstawie dostępnych wyników.

---

## Zmienne środowiskowe

Projekt wykorzystuje plik `.env` do przechowywania poufnych danych.

| Zmienna             | Opis                     |
| ------------------- | ------------------------ |
| PORT                | Port aplikacji           |
| WEATHERAPI_KEY      | Klucz API WeatherAPI     |
| OPENWEATHER_API_KEY | Klucz API OpenWeatherMap |

Plik `.env` nie powinien być dodawany do repozytorium Git.

---

## Docker

Projekt wykorzystuje dwa pliki:

* Dockerfile
* docker-compose.yml

Uruchomienie aplikacji:

```bash
docker-compose up -d
```

Zatrzymanie aplikacji:

```bash
docker-compose down
```

---

