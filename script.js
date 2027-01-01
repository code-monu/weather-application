const apiKey = "c4253502cbaa9daa092063dcc40eee64";
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const tempE1 = document.getElementById("temp");
const cityE1 = document. getElementById("city");
const humidityE1 = document.getElementById("humidity");
const windE1 = document.getElementById("wind");

async function checkWeather(city) {
    const baseUrl = "https://api.openweathermap.org/data/2.5/weather";
    const apiUrl = baseUrl + "?units=metric&q=" + encodeURIComponent(city) + "&appid=" + apiKey;
    try{
        const response = await fetch(apiUrl);
        if(!response.ok){
            alert("City nahi mili ya API key abhi activate nahi hui hai.");
            return;
        }

        const data = await response.json();
        cityE1.textContent = data.name;
        tempE1.innerHTML = Math.round(data.main.temp) + "&deg;C";
        humidityE1.textContent = "Humidity: " + data.main.humidity + "%";
        windE1.textContent = "Wind: " + data.wind.speed + "km/h";
        }catch (error){
            alert("Error: " + error.message);
        }
}

searchBtn.addEventListener("click",() => {
    const city = cityInput.value.trim();
    if(city !== ""){
        checkWeather(city);
    }
});

cityInput.addEventListener("keypress", (event) => {
    if(event.key === "Enter"){
        searchBtn.click();
    }
});