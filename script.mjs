import { API_Key } from "./key2.mjs";

const city = document.getElementById("city_name");
const temperature = document.querySelector(".temperature");
const btn = document.getElementById("btn");
let result_city = document.querySelector(".result_city");
let condition_temp = document.querySelector(".condition");
let tempmax = document.querySelector(".tempmax");
let tempmin = document.querySelector(".tempmin");
let humidity = document.querySelector(".humidity");
let wind = document.querySelector(".wind");
let img_temp = document.getElementById("img_temp");

btn.addEventListener("click", () => {
  if (city.value !== "") {
    fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=${API_Key}&q=${city.value}&aqi=no`,
    )
      .then((response) => response.json())
      .then((data) => {
        temperature.textContent = `${data.current.temp_c}°C`;
        result_city.textContent = data.location.name;
        condition_temp.textContent = data.current.condition.text;
        tempmax.textContent = `${data.forecast.forecastday[0].day.maxtemp_c}°C`;
        tempmin.textContent = `${data.forecast.forecastday[0].day.mintemp_c}°C`;
        humidity.textContent = `${data.current.humidity}%`;
        wind.textContent = `${data.current.wind_kph}km/h`;
        let weatherCondition = data.current.condition.text;
        switch (weatherCondition) {
          case "Mist":
          case "Fog":
          case "Haze":
            img_temp.src =
              "https://cdn-icons-png.flaticon.com/512/4005/4005901.png";
            break;
          case "Sunny":
          case "Clear":
            img_temp.src =
              "https://cdn-icons-png.flaticon.com/512/869/869869.png";
            break;
          case "Snow":
          case "Light snow":
          case "Blizzard":
            img_temp.src =
              "https://cdn-icons-png.flaticon.com/512/642/642102.png";
            break;
          case "Rain":
          case "Light rain":
          case "Heavy rain":
          case "Showers":
            img_temp.src =
              "https://cdn-icons-png.flaticon.com/512/414/414974.png";
            break;
          case "Cloudy":
          case "Partly cloudy":
          case "Overcast":
            img_temp.src =
              "https://cdn-icons-png.flaticon.com/512/414/414927.png";
            break;
          case "Thunderstorm":
            img_temp.src =
              "https://cdn-icons-png.flaticon.com/512/1146/1146860.png";
            break;
        }
      })
      .catch((error) => console.log(error));
    city.value = "";
  } else {
    alert("Por favor, Digite uma cidade");
  }
});
