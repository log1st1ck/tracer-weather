const apiKey = "5ebe63689cc2841fe2ea8d132cc23168";
const btn = document.getElementById('get-weather-btn');
const cityInput = document.getElementById('city-input');


async function getWeather(city) {
    if (!city) return; 

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=uk`;

    try {
        const response = await fetch(url);
        
        if (!response.ok) throw new Error("City not found");

        const data = await response.json();
        displayWeather(data);

    } catch (error) {
        console.error("Помилка:", error);
        document.getElementById('weather-result').innerHTML = `<p style="color: red;">Місто "${city}" не знайдено!</p>`;
    }
}

function displayWeather(data) {
    const resultDiv = document.getElementById('weather-result');
    const iconUrl = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    resultDiv.innerHTML = `
        <div class="weather-card">
            <h2>${data.name}, ${data.sys.country}</h2>
            <img src="${iconUrl}" alt="weather icon">
            <p class="temp">${Math.round(data.main.temp)}°C</p>
            <p class="desc">${data.weather[0].description}</p>
            <p>Вологість: ${data.main.humidity}%</p>
        </div>
    `;
}


btn.addEventListener('click', () => {
    getWeather(cityInput.value);
});


cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        getWeather(cityInput.value);
    }
});