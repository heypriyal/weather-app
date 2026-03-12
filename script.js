const inputBox = document.querySelector(".input-box")
const searchBtn = document.getElementById('searchBtn')
const weather_img = document.querySelector(".weather-img")
const temperature =document.querySelector(".temperature")
const description =document.querySelector(".description")
const humidity = document.getElementById("humidity")
const wind_speed = document.getElementById("wind-speed")

const weatherIcons = {
    Clouds: "cloud.png",
    Clear: "clear.png",
    Rain: "rain.png",
    Drizzle: "rain.png",
    Mist: "mist.png",
    Haze: "mist.png",
    Snow: "snow.png",
};


searchBtn.addEventListener("click",()=>{
    checkWeather(inputBox.value);
})

async function checkWeather(city) {
    const api_key = '79aca8a5c677f946ccc7cc2a179dc51d'; 
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;
    
    const weather_Data = await fetch(`${url}`).then(Response=>Response.json());
    console.log(weather_Data);
    temperature.innerHTML = `${Math.round(weather_Data.main.temp-273.15)}°C`;
    humidity.innerText = `${weather_Data.main.humidity}%`;
    wind_speed.innerText = `${weather_Data.wind.speed}km/h`;
    description.innerHTML= `${weather_Data.weather[0].description}`;


    const weatherMain = weather_Data.weather[0].main;

if (weatherIcons[weatherMain]) {
    weather_img.src = `./assests/${weatherIcons[weatherMain]}`;
} else {
    weather_img.src = "./assests/404.png"; // fallback image
}


}