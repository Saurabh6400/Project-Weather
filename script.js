document.addEventListener('DOMContentLoaded', () => {
    const apiKey = 'YOUR_API_KEY'; // Replace with your actual OpenWeatherMap API key
    if (apiKey === 'YOUR_API_KEY') {
        showError("Please replace 'YOUR_API_KEY' with your actual OpenWeatherMap API key in script.js", 'alert-special');
        return;
    }
    const cityInput = document.getElementById('city-input');
    const searchButton = document.getElementById('search-button');
    const currentCityEl = document.getElementById('current-city');
    const reminderCard = document.getElementById('reminder');
    const autocompleteResults = document.getElementById('autocomplete-results');
    
    // UI elements for current weather
    const currentWeatherIcon = document.querySelector('.current-weather .icon i');
    const currentTempEl = document.querySelector('.current-weather .temperature');
    const currentDescriptionEl = document.querySelector('.current-weather .description');
    const currentHumidityEl = document.querySelector('.current-weather .details p:nth-child(1)');
    const currentWindEl = document.querySelector('.current-weather .details p:nth-child(2)');

    // UI elements for forecast
    const forecastCardsContainer = document.querySelector('.forecast-cards');

    let suggestionSelected = false;

    const fetchWeatherData = async (city) => {
        const currentWeatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

        try {
            const [currentWeatherResponse, forecastResponse] = await Promise.all([
                fetch(currentWeatherUrl),
                fetch(forecastUrl)
            ]);

            if (!currentWeatherResponse.ok) {
                if (currentWeatherResponse.status === 404) {
                    showError(`City not found: ${city}. Please try again.`, 'alert-special');
                } else if (currentWeatherResponse.status === 401) {
                    showError('Invalid API key. Please check your OpenWeatherMap API key in script.js.', 'alert-high');
                } else {
                    showError(`HTTP error! status: ${currentWeatherResponse.status}`, 'alert-high');
                }
                return;
            }

            if (!forecastResponse.ok) {
                showError(`HTTP error! status: ${forecastResponse.status}`, 'alert-high');
                return;
            }

            const currentWeatherData = await currentWeatherResponse.json();
            const forecastData = await forecastResponse.json();

            updateUI({ current: currentWeatherData, forecast: forecastData });
            localStorage.setItem('weatherAppLastCity', city);
        } catch (error) {
            console.error("Fetch error:", error);
            if (error instanceof TypeError && error.message === 'Failed to fetch') {
                showError('Network error. Please check your internet connection or the API server status.', 'alert-high');
            } else {
                showError('An unexpected error occurred. Please try again later.', 'alert-high');
            }
        }
    };

    const fetchCitySuggestions = async (query) => {
        if (query.length < 3) {
            autocompleteResults.innerHTML = '';
            return;
        }
        const url = `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${apiKey}`;
        try {
            const response = await fetch(url);
            if (!response.ok) {
                return;
            }
            const data = await response.json();
            displaySuggestions(data);
        } catch (error) {
            console.error('Fetch city suggestions error:', error);
        }
    };

    const displaySuggestions = (suggestions) => {
        autocompleteResults.innerHTML = '';
        if (suggestions.length === 0) {
            return;
        }
        suggestions.forEach(suggestion => {
            const item = document.createElement('div');
            item.className = 'autocomplete-item';
            item.textContent = `${suggestion.name}, ${suggestion.country}`;
            item.addEventListener('click', () => {
                cityInput.value = `${suggestion.name}, ${suggestion.country}`;
                suggestionSelected = true;
                autocompleteResults.innerHTML = '';
                fetchWeatherData(cityInput.value);
            });
            autocompleteResults.appendChild(item);
        });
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
        const forecastDays = forecast.list.filter(item => item.dt_txt.includes('12:00:00'));
        forecastDays.forEach(day => {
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

    // Event Listeners
    searchButton.addEventListener('click', () => {
        const city = cityInput.value.trim();
        if (city) {
            fetchWeatherData(city);
            cityInput.value = '';
            autocompleteResults.innerHTML = '';
        } else {
            showError("Please enter a city name.", 'alert-special');
        }
    });

    cityInput.addEventListener('input', () => {
        const query = cityInput.value.trim();
        if (!suggestionSelected) {
            fetchCitySuggestions(query);
        }
        suggestionSelected = false;
    });

    cityInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            searchButton.click();
        }
    });

    document.addEventListener('click', (event) => {
        if (!cityInput.contains(event.target) && !autocompleteResults.contains(event.target)) {
            autocompleteResults.innerHTML = '';
        }
    });

    // Initial Load
    const lastSearchedCity = localStorage.getItem('weatherAppLastCity');
    if (lastSearchedCity) {
        fetchWeatherData(lastSearchedCity);
    } else {
        // Default city if no history
        fetchWeatherData('London'); 
    }
});