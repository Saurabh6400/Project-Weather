document.addEventListener('DOMContentLoaded', () => {
    const cityInput = document.getElementById('city-input');
    const searchButton = document.getElementById('search-button');
    const reminderButton = document.getElementById('reminder-button');
    const currentCityEl = document.getElementById('current-city');
    const reminderCard = document.getElementById('reminder');
    const reminderSettings = document.getElementById('reminder-settings');
    const reminderForm = document.getElementById('reminder-form');
    const reminderCityInput = document.getElementById('reminder-city');
    const deleteReminderButton = document.getElementById('delete-reminder');
    
    // UI elements for current weather
    const currentWeatherIcon = document.querySelector('.current-weather .icon i');
    const currentTempEl = document.querySelector('.current-weather .temperature');
    const currentDescriptionEl = document.querySelector('.current-weather .description');
    const currentHumidityEl = document.querySelector('.current-weather .details p:nth-child(1)');
    const currentWindEl = document.querySelector('.current-weather .details p:nth-child(2)');

    // UI elements for forecast
    const forecastCardsContainer = document.querySelector('.forecast-cards');

    // Dummy weather data for different cities
    const weatherData = {
        "pokhara": {
            current: {
                name: "Pokhara",
                main: { temp: 22, humidity: 60 },
                weather: [{ description: "Partly Cloudy", id: 802 }],
                wind: { speed: 15 }
            },
            forecast: [
                { dt: 1637481600, main: { temp_max: 18, temp_min: 10 }, weather: [{ description: "Cloudy", id: 803 }] },
                { dt: 1637568000, main: { temp_max: 20, temp_min: 12 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637654400, main: { temp_max: 15, temp_min: 8 }, weather: [{ description: "Rainy", id: 500 }] },
                { dt: 1637740800, main: { temp_max: 17, temp_min: 9 }, weather: [{ description: "Windy", id: 761 }] },
                { dt: 1637827200, main: { temp_max: 5, temp_min: -2 }, weather: [{ description: "Snowy", id: 601 }] }
            ]
        },
        "london": {
            current: {
                name: "London",
                main: { temp: 10, humidity: 80 },
                weather: [{ description: "Cloudy", id: 804 }],
                wind: { speed: 20 }
            },
            forecast: [
                { dt: 1637481600, main: { temp_max: 12, temp_min: 8 }, weather: [{ description: "Cloudy", id: 803 }] },
                { dt: 1637568000, main: { temp_max: 14, temp_min: 9 }, weather: [{ description: "Light Rain", id: 500 }] },
                { dt: 1637654400, main: { temp_max: 11, temp_min: 7 }, weather: [{ description: "Cloudy", id: 804 }] },
                { dt: 1637740800, main: { temp_max: 13, temp_min: 8 }, weather: [{ description: "Partly Cloudy", id: 802 }] },
                { dt: 1637827200, main: { temp_max: 10, temp_min: 6 }, weather: [{ description: "Windy", id: 761 }] }
            ]
        },
        "new york": {
            current: {
                name: "New York",
                main: { temp: 15, humidity: 70 },
                weather: [{ description: "Sunny", id: 800 }],
                wind: { speed: 10 }
            },
            forecast: [
                { dt: 1637481600, main: { temp_max: 18, temp_min: 10 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637568000, main: { temp_max: 20, temp_min: 12 }, weather: [{ description: "Partly Cloudy", id: 802 }] },
                { dt: 1637654400, main: { temp_max: 16, temp_min: 9 }, weather: [{ description: "Cloudy", id: 803 }] },
                { dt: 1637740800, main: { temp_max: 19, temp_min: 11 }, weather: [{ description: "Light Rain", id: 500 }] },
                { dt: 1637827200, main: { temp_max: 14, temp_min: 7 }, weather: [{ description: "Windy", id: 761 }] }
            ]
        },
        "kathmandu": {
            current: {
                name: "Kathmandu",
                main: { temp: 18, humidity: 65 },
                weather: [{ description: "Haze", id: 721 }],
                wind: { speed: 5 }
            },
            forecast: [
                { dt: 1637481600, main: { temp_max: 20, temp_min: 12 }, weather: [{ description: "Haze", id: 721 }] },
                { dt: 1637568000, main: { temp_max: 22, temp_min: 14 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637654400, main: { temp_max: 19, temp_min: 11 }, weather: [{ description: "Partly Cloudy", id: 802 }] },
                { dt: 1637740800, main: { temp_max: 21, temp_min: 13 }, weather: [{ description: "Haze", id: 721 }] },
                { dt: 1637827200, main: { temp_max: 17, temp_min: 9 }, weather: [{ description: "Light Rain", id: 500 }] }
            ]
        },
        "lalitpur": {
            current: {
                name: "Lalitpur",
                main: { temp: 19, humidity: 63 },
                weather: [{ description: "Sunny", id: 800 }],
                wind: { speed: 6 }
            },
            forecast: [
                { dt: 1637481600, main: { temp_max: 21, temp_min: 13 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637568000, main: { temp_max: 23, temp_min: 15 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637654400, main: { temp_max: 20, temp_min: 12 }, weather: [{ description: "Partly Cloudy", id: 802 }] },
                { dt: 1637740800, main: { temp_max: 22, temp_min: 14 }, weather: [{ description: "Haze", id: 721 }] },
                { dt: 1637827200, main: { temp_max: 18, temp_min: 10 }, weather: [{ description: "Cloudy", id: 803 }] }
            ]
        },
        "bharatpur": {
            current: {
                name: "Bharatpur",
                main: { temp: 25, humidity: 75 },
                weather: [{ description: "Partly Cloudy", id: 802 }],
                wind: { speed: 8 }
            },
            forecast: [
                { dt: 1637481600, main: { temp_max: 28, temp_min: 20 }, weather: [{ description: "Partly Cloudy", id: 802 }] },
                { dt: 1637568000, main: { temp_max: 30, temp_min: 22 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637654400, main: { temp_max: 27, temp_min: 19 }, weather: [{ description: "Cloudy", id: 803 }] },
                { dt: 1637740800, main: { temp_max: 29, temp_min: 21 }, weather: [{ description: "Haze", id: 721 }] },
                { dt: 1637827200, main: { temp_max: 26, temp_min: 18 }, weather: [{ description: "Light Rain", id: 500 }] }
            ]
        },
        "birgunj": {
            current: {
                name: "Birgunj",
                main: { temp: 28, humidity: 80 },
                weather: [{ description: "Haze", id: 721 }],
                wind: { speed: 7 }
            },
            forecast: [
                { dt: 1637481600, main: { temp_max: 30, temp_min: 22 }, weather: [{ description: "Haze", id: 721 }] },
                { dt: 1637568000, main: { temp_max: 32, temp_min: 24 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637654400, main: { temp_max: 29, temp_min: 21 }, weather: [{ description: "Partly Cloudy", id: 802 }] },
                { dt: 1637740800, main: { temp_max: 31, temp_min: 23 }, weather: [{ description: "Haze", id: 721 }] },
                { dt: 1637827200, main: { temp_max: 28, temp_min: 20 }, weather: [{ description: "Light Rain", id: 500 }] }
            ]
        },
        "biratnagar": {
            current: {
                name: "Biratnagar",
                main: { temp: 26, humidity: 78 },
                weather: [{ description: "Sunny", id: 800 }],
                wind: { speed: 9 }
            },
            forecast: [
                { dt: 1637481600, main: { temp_max: 29, temp_min: 21 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637568000, main: { temp_max: 31, temp_min: 23 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637654400, main: { temp_max: 28, temp_min: 20 }, weather: [{ description: "Partly Cloudy", id: 802 }] },
                { dt: 1637740800, main: { temp_max: 30, temp_min: 22 }, weather: [{ description: "Haze", id: 721 }] },
                { dt: 1637827200, main: { temp_max: 27, temp_min: 19 }, weather: [{ description: "Cloudy", id: 803 }] }
            ]
        },
        "hetauda": {
            current: {
                name: "Hetauda",
                main: { temp: 24, humidity: 70 },
                weather: [{ description: "Sunny", id: 800 }],
                wind: { speed: 6 }
            },
            forecast: [
                { dt: 1637481600, main: { temp_max: 26, temp_min: 18 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637568000, main: { temp_max: 28, temp_min: 20 }, weather: [{ description: "Partly Cloudy", id: 802 }] },
                { dt: 1637654400, main: { temp_max: 25, temp_min: 17 }, weather: [{ description: "Haze", id: 721 }] },
                { dt: 1637740800, main: { temp_max: 27, temp_min: 19 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637827200, main: { temp_max: 24, temp_min: 16 }, weather: [{ description: "Cloudy", id: 803 }] }
            ]
        },
        "dharan": {
            current: {
                name: "Dharan",
                main: { temp: 23, humidity: 68 },
                weather: [{ description: "Partly Cloudy", id: 802 }],
                wind: { speed: 5 }
            },
            forecast: [
                { dt: 1637481600, main: { temp_max: 25, temp_min: 17 }, weather: [{ description: "Partly Cloudy", id: 802 }] },
                { dt: 1637568000, main: { temp_max: 27, temp_min: 19 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637654400, main: { temp_max: 24, temp_min: 16 }, weather: [{ description: "Haze", id: 721 }] },
                { dt: 1637740800, main: { temp_max: 26, temp_min: 18 }, weather: [{ description: "Partly Cloudy", id: 802 }] },
                { dt: 1637827200, main: { temp_max: 23, temp_min: 15 }, weather: [{ description: "Light Rain", id: 500 }] }
            ]
        },
        "bhimdatta": {
            current: {
                name: "Bhimdatta",
                main: { temp: 27, humidity: 72 },
                weather: [{ description: "Sunny", id: 800 }],
                wind: { speed: 8 }
            },
            forecast: [
                { dt: 1637481600, main: { temp_max: 29, temp_min: 21 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637568000, main: { temp_max: 31, temp_min: 23 }, weather: [{ description: "Partly Cloudy", id: 802 }] },
                { dt: 1637654400, main: { temp_max: 28, temp_min: 20 }, weather: [{ description: "Haze", id: 721 }] },
                { dt: 1637740800, main: { temp_max: 30, temp_min: 22 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637827200, main: { temp_max: 27, temp_min: 19 }, weather: [{ description: "Cloudy", id: 803 }] }
            ]
        },
        "itahari": {
            current: {
                name: "Itahari",
                main: { temp: 25, humidity: 75 },
                weather: [{ description: "Partly Cloudy", id: 802 }],
                wind: { speed: 7 }
            },
            forecast: [
                { dt: 1637481600, main: { temp_max: 28, temp_min: 20 }, weather: [{ description: "Partly Cloudy", id: 802 }] },
                { dt: 1637568000, main: { temp_max: 30, temp_min: 22 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637654400, main: { temp_max: 27, temp_min: 19 }, weather: [{ description: "Haze", id: 721 }] },
                { dt: 1637740800, main: { temp_max: 29, temp_min: 21 }, weather: [{ description: "Partly Cloudy", id: 802 }] },
                { dt: 1637827200, main: { temp_max: 26, temp_min: 18 }, weather: [{ description: "Light Rain", id: 500 }] }
            ]
        },
        "kalaiya": {
            current: {
                name: "Kalaiya",
                main: { temp: 28, humidity: 80 },
                weather: [{ description: "Haze", id: 721 }],
                wind: { speed: 7 }
            },
            forecast: [
                { dt: 1637481600, main: { temp_max: 30, temp_min: 22 }, weather: [{ description: "Haze", id: 721 }] },
                { dt: 1637568000, main: { temp_max: 32, temp_min: 24 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637654400, main: { temp_max: 29, temp_min: 21 }, weather: [{ description: "Partly Cloudy", id: 802 }] },
                { dt: 1637740800, main: { temp_max: 31, temp_min: 23 }, weather: [{ description: "Haze", id: 721 }] },
                { dt: 1637827200, main: { temp_max: 28, temp_min: 20 }, weather: [{ description: "Light Rain", id: 500 }] }
            ]
        },
        "janakpur": {
            current: {
                name: "Janakpur",
                main: { temp: 27, humidity: 78 },
                weather: [{ description: "Sunny", id: 800 }],
                wind: { speed: 6 }
            },
            forecast: [
                { dt: 1637481600, main: { temp_max: 29, temp_min: 21 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637568000, main: { temp_max: 31, temp_min: 23 }, weather: [{ description: "Partly Cloudy", id: 802 }] },
                { dt: 1637654400, main: { temp_max: 28, temp_min: 20 }, weather: [{ description: "Haze", id: 721 }] },
                { dt: 1637740800, main: { temp_max: 30, temp_min: 22 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637827200, main: { temp_max: 27, temp_min: 19 }, weather: [{ description: "Cloudy", id: 803 }] }
            ]
        },
        "nepalgunj": {
            current: {
                name: "Nepalgunj",
                main: { temp: 29, humidity: 75 },
                weather: [{ description: "Sunny", id: 800 }],
                wind: { speed: 9 }
            },
            forecast: [
                { dt: 1637481600, main: { temp_max: 31, temp_min: 23 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637568000, main: { temp_max: 33, temp_min: 25 }, weather: [{ description: "Partly Cloudy", id: 802 }] },
                { dt: 1637654400, main: { temp_max: 30, temp_min: 22 }, weather: [{ description: "Haze", id: 721 }] },
                { dt: 1637740800, main: { temp_max: 32, temp_min: 24 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637827200, main: { temp_max: 29, temp_min: 21 }, weather: [{ description: "Cloudy", id: 803 }] }
            ]
        },
        "ghorahi": {
            current: {
                name: "Ghorahi",
                main: { temp: 26, humidity: 70 },
                weather: [{ description: "Partly Cloudy", id: 802 }],
                wind: { speed: 7 }
            },
            forecast: [
                { dt: 1637481600, main: { temp_max: 28, temp_min: 20 }, weather: [{ description: "Partly Cloudy", id: 802 }] },
                { dt: 1637568000, main: { temp_max: 30, temp_min: 22 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637654400, main: { temp_max: 27, temp_min: 19 }, weather: [{ description: "Haze", id: 721 }] },
                { dt: 1637740800, main: { temp_max: 29, temp_min: 21 }, weather: [{ description: "Partly Cloudy", id: 802 }] },
                { dt: 1637827200, main: { temp_max: 26, temp_min: 18 }, weather: [{ description: "Light Rain", id: 500 }] }
            ]
        },
        "tulsipur": {
            current: {
                name: "Tulsipur",
                main: { temp: 25, humidity: 72 },
                weather: [{ description: "Sunny", id: 800 }],
                wind: { speed: 6 }
            },
            forecast: [
                { dt: 1637481600, main: { temp_max: 27, temp_min: 19 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637568000, main: { temp_max: 29, temp_min: 21 }, weather: [{ description: "Partly Cloudy", id: 802 }] },
                { dt: 1637654400, main: { temp_max: 26, temp_min: 18 }, weather: [{ description: "Haze", id: 721 }] },
                { dt: 1637740800, main: { temp_max: 28, temp_min: 20 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637827200, main: { temp_max: 25, temp_min: 17 }, weather: [{ description: "Cloudy", id: 803 }] }
            ]
        },
        "butwal": {
            current: {
                name: "Butwal",
                main: { temp: 26, humidity: 74 },
                weather: [{ description: "Partly Cloudy", id: 802 }],
                wind: { speed: 8 }
            },
            forecast: [
                { dt: 1637481600, main: { temp_max: 28, temp_min: 20 }, weather: [{ description: "Partly Cloudy", id: 802 }] },
                { dt: 1637568000, main: { temp_max: 30, temp_min: 22 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637654400, main: { temp_max: 27, temp_min: 19 }, weather: [{ description: "Haze", id: 721 }] },
                { dt: 1637740800, main: { temp_max: 29, temp_min: 21 }, weather: [{ description: "Partly Cloudy", id: 802 }] },
                { dt: 1637827200, main: { temp_max: 26, temp_min: 18 }, weather: [{ description: "Light Rain", id: 500 }] }
            ]
        },
        "dhangadhi": {
            current: {
                name: "Dhangadhi",
                main: { temp: 28, humidity: 76 },
                weather: [{ description: "Sunny", id: 800 }],
                wind: { speed: 9 }
            },
            forecast: [
                { dt: 1637481600, main: { temp_max: 30, temp_min: 22 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637568000, main: { temp_max: 32, temp_min: 24 }, weather: [{ description: "Partly Cloudy", id: 802 }] },
                { dt: 1637654400, main: { temp_max: 29, temp_min: 21 }, weather: [{ description: "Haze", id: 721 }] },
                { dt: 1637740800, main: { temp_max: 31, temp_min: 23 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637827200, main: { temp_max: 28, temp_min: 20 }, weather: [{ description: "Cloudy", id: 803 }] }
            ]
        },
        "chitwan": {
            current: {
                name: "Chitwan",
                main: { temp: 25, humidity: 75 },
                weather: [{ description: "Partly Cloudy", id: 802 }],
                wind: { speed: 8 }
            },
            forecast: [
                { dt: 1637481600, main: { temp_max: 28, temp_min: 20 }, weather: [{ description: "Partly Cloudy", id: 802 }] },
                { dt: 1637568000, main: { temp_max: 30, temp_min: 22 }, weather: [{ description: "Sunny", id: 800 }] },
                { dt: 1637654400, main: { temp_max: 27, temp_min: 19 }, weather: [{ description: "Cloudy", id: 803 }] },
                { dt: 1637740800, main: { temp_max: 29, temp_min: 21 }, weather: [{ description: "Haze", id: 721 }] },
                { dt: 1637827200, main: { temp_max: 26, temp_min: 18 }, weather: [{ description: "Light Rain", id: 500 }] }
            ]
        }
    };

    const searchWeather = (city) => {
        const cityData = weatherData[city.toLowerCase()];
        if (cityData) {
            updateUI(cityData);
        } else {
            showError(`Weather data for ${city} not found. Please try another city.`, 'alert-special');
        }
    };
    
    const updateUI = (data) => {
        // Clear previous error messages
        showError(''); 

        // Update current weather
        const { current, forecast } = data;
        currentCityEl.textContent = current.name;
        currentTempEl.textContent = `${Math.round(current.main.temp)}°C`;
        currentDescriptionEl.textContent = current.weather[0].description;
        currentWeatherIcon.className = `fas ${getWeatherIcon(current.weather[0].id)}`;
        currentHumidityEl.textContent = `Humidity: ${current.main.humidity}%`;
        currentWindEl.textContent = `Wind Speed: ${current.wind.speed} m/s`;

        // Update forecast
        forecastCardsContainer.innerHTML = ''; // Clear old forecast cards
        forecast.forEach(day => {
            const forecastCard = document.createElement('div');
            forecastCard.className = 'forecast-card';
            forecastCard.innerHTML = `
                <p class="date">${new Date(day.dt * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                <div class="icon"><i class="fas ${getWeatherIcon(day.weather[0].id, true)}"></i></div>
                <p class="description">${day.weather[0].description}</p>
                <p class="temp-range">${Math.round(day.main.temp_max)}°C / ${Math.round(day.main.temp_min)}°C</p>
            `;
            forecastCardsContainer.appendChild(forecastCard);
        });

        // Update weather alert
        generateWeatherAlert(current.weather[0].description, current.main.temp);
    };

    const generateWeatherAlert = (description, temperature) => {
        const weatherDesc = description.toLowerCase();
        reminderCard.classList.remove('alert-high', 'alert-special', 'alert-normal');

        if (['rain', 'storm', 'snow', 'sleet', 'blizzard'].some(term => weatherDesc.includes(term))) {
            reminderCard.textContent = "⚠️ High alert! Bad weather expected today.";
            reminderCard.classList.add('alert-high');
        } else if (temperature < 15) {
            reminderCard.textContent = "⚠️ It’s quite cold! Wear warm clothes.";
            reminderCard.classList.add('alert-special');
        } else {
            reminderCard.textContent = "✅ Weather looks normal today.";
            reminderCard.classList.add('alert-normal');
        }
    };
    
    const showError = (message, alertType = 'alert-high') => {
        reminderCard.textContent = message;
        reminderCard.classList.remove('alert-high', 'alert-special', 'alert-normal');
        if (message) {
            reminderCard.classList.add(alertType);
        }
    };

    const getWeatherIcon = (code, isForecast = false) => {
        // See: https://openweathermap.org/weather-conditions
        if (code >= 200 && code < 300) return 'fa-bolt'; // Thunderstorm
        if (code >= 300 && code < 400) return 'fa-cloud-rain'; // Drizzle
        if (code >= 500 && code < 600) return 'fa-cloud-showers-heavy'; // Rain
        if (code >= 600 && code < 700) return 'fa-snowflake'; // Snow
        if (code >= 700 && code < 800) return 'fa-smog'; // Atmosphere
        if (code === 800) return 'fa-sun'; // Clear
        if (code === 801) return 'fa-cloud-sun'; // Clouds
        if (code > 801 && code < 805) return 'fa-cloud'; // Clouds
        return isForecast ? 'fa-cloud' : 'fa-question-circle'; // Default
    };

    const requestNotificationPermission = async () => {
        if (!("Notification" in window)) {
            alert("This browser does not support desktop notification");
            return;
        }
        const permission = await Notification.requestPermission();
        if (permission !== "granted") {
            alert("Notification permission not granted.");
        }
    };

    const showReminderSettings = () => {
        reminderSettings.style.display = 'block';
    };

    const hideReminderSettings = () => {
        reminderSettings.style.display = 'none';
    };

    const saveReminder = (city) => {
        localStorage.setItem('reminderCity', city);
        alert(`Reminder saved for ${city}.`);
        hideReminderSettings();
    };

    const deleteReminder = () => {
        localStorage.removeItem('reminderCity');
        alert('Reminder deleted.');
        hideReminderSettings();
    };

    const checkTime = () => {
        const now = new Date();
        const reminderCity = localStorage.getItem('reminderCity');
        if (reminderCity && now.getHours() === 7 && now.getMinutes() === 0) {
            const cityData = weatherData[reminderCity.toLowerCase()];
            if (cityData) {
                const { name, main, weather } = cityData.current;
                const notification = new Notification(`Weather in ${name}`, {
                    body: `${main.temp}°C, ${weather[0].description}`,
                    icon: 'icon.png'
                });
            }
        }
    };

    const startReminderService = () => {
        requestNotificationPermission();
        setInterval(checkTime, 60000); // Check every minute
    };

    // Event Listeners
    searchButton.addEventListener('click', () => {
        const city = cityInput.value.trim();
        if (city) {
            searchWeather(city);
            cityInput.value = '';
        } else {
            showError("Please enter a city name.", 'alert-special');
        }
    });

    cityInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            searchButton.click();
        }
    });

    reminderButton.addEventListener('click', () => {
        if (reminderSettings.style.display === 'none') {
            showReminderSettings();
        } else {
            hideReminderSettings();
        }
    });

    reminderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const city = reminderCityInput.value.trim();
        if (city) {
            saveReminder(city);
        }
    });

    deleteReminderButton.addEventListener('click', deleteReminder);

    // Initial Load
    searchWeather('Pokhara');
    startReminderService();
});