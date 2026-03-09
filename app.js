function WeatherApp() {

  this.apiKey = "YOUR_API_KEY";

  this.searchInput = document.getElementById("searchInput");
  this.searchBtn = document.getElementById("searchBtn");
  this.weatherContainer = document.getElementById("weatherContainer");
  this.forecastContainer = document.getElementById("forecastContainer");

}

WeatherApp.prototype.init = function () {

  this.showWelcome();

  this.searchBtn.addEventListener(
    "click",
    this.handleSearch.bind(this)
  );

};

WeatherApp.prototype.showWelcome = function () {

  this.weatherContainer.innerHTML = `
    <h2>Welcome to SkyFetch 🌤</h2>
    <p>Search for a city to see weather details</p>
  `;

};

WeatherApp.prototype.handleSearch = function () {

  const city = this.searchInput.value.trim();

  if (!city) return;

  this.getWeather(city);

};

WeatherApp.prototype.getWeather = async function (city) {

  try {

    this.showLoading();

    const weatherURL =
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${this.apiKey}`;

    const forecastURL =
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${this.apiKey}`;

    const [weatherRes, forecastRes] = await Promise.all([
      fetch(weatherURL),
      fetch(forecastURL)
    ]);

    const weatherData = await weatherRes.json();
    const forecastData = await forecastRes.json();

    this.displayWeather(weatherData);

    const processedForecast =
      this.processForecastData(forecastData.list);

    this.displayForecast(processedForecast);

  }

  catch (error) {

    this.showError("City not found");

  }

};

WeatherApp.prototype.displayWeather = function (data) {

  const icon = data.weather[0].icon;

  this.weatherContainer.innerHTML = `
    <h2>${data.name}</h2>
    <img src="https://openweathermap.org/img/wn/${icon}@2x.png">
    <h3>${data.main.temp}°C</h3>
    <p>${data.weather[0].description}</p>
  `;

};

WeatherApp.prototype.processForecastData = function (list) {

  const daily = list.filter(item =>
    item.dt_txt.includes("12:00:00")
  );

  return daily.slice(0, 5);

};

WeatherApp.prototype.displayForecast = function (forecast) {

  this.forecastContainer.innerHTML = "";

  forecast.forEach(day => {

    const date = new Date(day.dt_txt);

    const dayName = date.toLocaleDateString(
      "en-US",
      { weekday: "long" }
    );

    const icon = day.weather[0].icon;

    this.forecastContainer.innerHTML += `
      <div class="forecast-card">
        <h4>${dayName}</h4>
        <img src="https://openweathermap.org/img/wn/${icon}.png">
        <p>${day.main.temp}°C</p>
        <p>${day.weather[0].description}</p>
      </div>
    `;

  });

};

WeatherApp.prototype.showLoading = function () {

  this.weatherContainer.innerHTML =
    `<p>Loading weather...</p>`;

};

WeatherApp.prototype.showError = function (message) {

  this.weatherContainer.innerHTML =
    `<p style="color:red">${message}</p>`;

};

const app = new WeatherApp();
app.init();