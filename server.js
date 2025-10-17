const express = require("express");
const https = require("https");
const cors = require("cors");
const path = require("path");

const app = express();
const port = 3000;

// Enable CORS
app.use(cors());

// Serve frontend files
app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "weather-app.html"));
});

// Weather API Route
app.get("/api/weather/:city", (req, res) => {
  const city = req.params.city;
  const url = `https://wttr.in/${city}?format=j1`;

  const options = {
    headers: {
      "User-Agent": "Mozilla/5.0",
      "Accept": "application/json",
    },
  };

  https
    .get(url, options, (response) => {
      let data = "";

      response.on("data", (chunk) => {
        data += chunk;
      });

      response.on("end", () => {
        try {
          const jsonData = JSON.parse(data);
          const currentCondition = jsonData.current_condition[0];
          const astronomy = jsonData.weather[0].astronomy[0];

          const result = {
            city: city,
            temp_C: currentCondition.temp_C,
            temp_F: currentCondition.temp_F,
            weatherDesc: currentCondition.weatherDesc[0].value,
            humidity: currentCondition.humidity,
            windSpeedKmph: currentCondition.windspeedKmph,
            windDir: currentCondition.winddir16Point,
            feelsLikeC: currentCondition.FeelsLikeC,
            feelsLikeF: currentCondition.FeelsLikeF,
            sunrise: astronomy.sunrise,
            sunset: astronomy.sunset,
          };

          res.json(result);
        } catch (err) {
          console.error("Error parsing JSON:", err.message);
          res.status(500).json({ error: "Failed to fetch weather" });
        }
      });
    })
    .on("error", (err) => {
      console.error("HTTPS request error:", err.message);
      res.status(500).json({ error: "Failed to fetch weather" });
    });
});

app.listen(port, () => {
  console.log(`Weather server running at http://localhost:${port}`);
});
