const apiKey = "5a2a6887676ca1bd6db199056cbe8541"; // Replace with your OpenWeather API key
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".input");
const searchBtn = document.querySelector(".search-button");
const weather = document.querySelector(".weather-img");
const temp = document.querySelector(".degree-text");
const city = document.querySelector(".location-name");
const humidity = document.querySelector(".humidity");
const windSpeed = document.querySelector(".wind-speed");
const error = document.querySelector(".error");
const info = document.querySelector(".information");

// Weather image mapping
const weatherImages = {
  Clouds: "./images/clouds.png",
  Clear: "./images/clear.png",
  Drizzle: "./images/drizzle.png",
  Mist: "./images/mist.png",
  Rain: "./images/rain.png",
  Snow: "./images/snow.png",
  Thunderstorm: "./images/thunderstorm.png",
  Haze: "./images/mist.png",
  Smoke: "./images/mist.png",
  Fog: "./images/mist.png",
};

// Search button click
searchBtn.addEventListener("click", () => {
  const cityName = searchBox.value.trim();

  if (!cityName) {
    error.innerHTML = "Please enter a city name.";
    error.style.display = "block";
    info.style.display = "none";
    return;
  }

  checkWeather(cityName);
});

// Search on Enter key
searchBox.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});

async function checkWeather(cityName) {
  try {
    const response = await fetch(
      `${apiUrl}${encodeURIComponent(cityName)}&appid=${apiKey}`,
    );

    if (!response.ok) {
      error.innerHTML = "City not found!";
      error.style.display = "block";
      info.style.display = "none";
      return;
    }

    const data = await response.json();

    console.log(data);

    // Set weather image
    weather.src = weatherImages[data.weather[0].main] || "./images/default.png";

    // Update weather information
    temp.innerHTML = `${Math.round(data.main.temp)}°C`;
    city.innerHTML = data.name;
    humidity.innerHTML = `${data.main.humidity}%`;

    // Convert m/s to km/h
    windSpeed.innerHTML = `${(data.wind.speed * 3.6).toFixed(1)} km/h`;

    error.style.display = "none";
    info.style.display = "block";
  } catch (err) {
    console.error(err);

    error.innerHTML = "Network error. Please check your internet connection.";
    error.style.display = "block";
    info.style.display = "none";
  }
}
