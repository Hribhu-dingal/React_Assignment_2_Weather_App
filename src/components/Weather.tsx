import {
  Box,
  Button,
  Container,
  Skeleton,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import axios from "axios";
import React, { useState } from "react";
import type { WeatherType } from "../typescript/interface/weather.interface";
import SearchIcon from "@mui/icons-material/Search";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import weatherBackgound from "../assets/Google-Weather-app-for-Android-is-getting-a-Material-You-redesign.jpg"

const Weather = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [weather, setWeather] = useState<WeatherType | null>(null);
  const [location, setLocation] = useState<string>("");
  const [tempUnit, settempUnit] = useState<"celsius" | "fahrenheit">("celsius");

  const API_KEY = "6b94627507f54e45cca1847cead8b2a0";

  const handleSearch = async () => {
    if (!location) {
      setError("No location entered");
      return;
    }

    setWeather(null);
    setLoading(true);

    try {
      setError("");

      const response = await axios.get(
        "https://api.openweathermap.org/data/2.5/weather",
        {
          params: {
            q: location,
            appid: API_KEY,
            units: "metric",
          },
        },
      );
      setWeather(response?.data);
      setLocation("");
    } catch (error: any) {
      setError("Location Not Found");
    } finally {
      setLoading(false);
    }
  };

  const handlUnitChange = (
    _: React.MouseEvent,
    newUnit: "celsius" | "fahrenheit",
  ) => {
    if (newUnit !== null) {
      settempUnit(newUnit);
    }
  };

  const tempChange = () => {
    if (!weather) return;

    const newTemp = weather?.main?.temp;
    if (tempUnit === "fahrenheit") {
      return (newTemp * 9) / 5 + 32;
    }

    return newTemp;
  };

  return (
    <>
      <Container
        maxWidth="sm"
        sx={{
          backgroundImage: `url(${weatherBackgound})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
          border: "1px solid rgba(255,255,255,0.3)",
          p: 4,
          borderRadius: "10px",
          display: "flex",
          flexDirection: "column",
          mt: 8,
        }}
      >
        <Box
          sx={{
            borderRadius: "16px",
            background: "rgba(255, 255, 255, 0.25)",
            backdropFilter: "blur(60px)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
            border: "1px solid rgba(255,255,255,0.3)",
            display: "flex",
            flexDirection: "row",
            gap: 4,
            justifyContent: "center",
            py: 2,
          }}
        >
          <TextField
            id="outlined-basic"
            label="Enter Location"
            variant="outlined"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            error={!!error}
            helperText={error}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "30px",
                backgroundColor: "white",
                overflow: "hidden",
              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "rgba(0,0,0,0.23)",
              },
              width: 3 / 4,
            }}
          />
          <Button
            variant="contained"
            onClick={handleSearch}
            sx={{
              borderRadius: "100px",
              background: "white",
              color: "blue",
              height: "56px",
              minWidth: "56px",
            }}
          >
            <SearchIcon />
          </Button>
        </Box>

        {loading ? (
          <Box sx={{ mt: 4 }}>
            <Skeleton />
            <Skeleton animation="wave" />
            <Skeleton animation={false} />
          </Box>
        ) : (
          weather && (
            <Box
              sx={{
                p: 4,
                borderRadius: "16px",
                background: "rgba(255, 255, 255, 0.25)",
                backdropFilter: "blur(60px)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
                border: "1px solid rgba(255,255,255,0.3)",
                mt: 4,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                <Box
                  sx={{
                    color: "rgb(255, 255, 255)",
                    textAlign: "center",
                    fontWeight: "bold",
                  }}
                >
                  <Typography variant="h4">
                    <LocationOnIcon />
                    {weather.name}
                  </Typography>

                  <Box
                    component="img"
                    src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                    alt="weather icon"
                    sx={{ width: 100, height: 100 }}
                  />

                  <Typography variant="subtitle1" sx={{fontWeight:"bold"}}>
                    {weather.weather[0].description.toUpperCase()}
                  </Typography>
                </Box>

                <Box sx={{ color: "rgb(255, 255, 255)" }}>
                  <ToggleButtonGroup
                    value={tempUnit}
                    exclusive
                    onChange={handlUnitChange}
                    sx={{ marginBottom: 2 }}
                  >
                    <ToggleButton value="celsius" sx={{ maxHeight: "36px" }}>
                      °C
                    </ToggleButton>
                    <ToggleButton value="fahrenheit" sx={{ maxHeight: "36px" }}>
                      °F
                    </ToggleButton>
                  </ToggleButtonGroup>

                  <Typography
                    variant="h2"
                    sx={{
                      fontWeight: "bold",
                    }}
                  >
                    {tempChange()?.toFixed()}{" "}
                    {tempUnit === "celsius" ? "°C" : "°F"}
                  </Typography>
                </Box>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                  gap: 2,
                  px: 4,
                  py: 2,
                  mt: 4,
                  color: "white",
                }}
              >
                <Box sx={{ textAlign: "center" }}>
                  <Typography variant="subtitle2">Pressure</Typography>
                  <Typography variant="h6">
                    {weather.main.pressure} mb
                  </Typography>
                </Box>

                <Box sx={{ textAlign: "center" }}>
                  <Typography variant="subtitle2">Humidity</Typography>
                  <Typography variant="h6">
                    {weather.main.humidity} %
                  </Typography>
                </Box>

                <Box sx={{ textAlign: "center" }}>
                  <Typography variant="subtitle2">Wind Speed</Typography>
                  <Typography variant="h6">
                    {weather.wind.speed} km/h
                  </Typography>
                </Box>
              </Box>
            </Box>
          )
        )}
      </Container>
    </>
  );
};

export default Weather;
