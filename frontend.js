async function loadWeather() {
    const res = await fetch("http://localhost:3000/backend");
    const data = await res.json();

    function showWeather() {
        const cityInfo = document.createElement("p");
        const locationInfo = document.createElement("p");
        const temperatureInfo = document.createElement("p");
        const descOfTemperature = document.createElement("p");

        cityInfo.innerHTML = `Place : ${data.request.query}`;
        locationInfo.innerHTML = `Time : ${data.location.localtime}`;
        temperatureInfo.innerHTML = `Temperature : ${data.current.temperature}`;
        descOfTemperature.innerHTML = `In your place now is ${data.current.weather_descriptions}`;

        document.getElementById("root").appendChild(cityInfo);
        document.getElementById("root").appendChild(locationInfo);
        document.getElementById("root").appendChild(temperatureInfo);
        document.getElementById("root").appendChild(descOfTemperature);
    }

    const button = document.createElement("button");
    button.innerText = "Weather";
    document.getElementById("root").appendChild(button);

    button.addEventListener("click", () => {
        showWeather()
    });
}

loadWeather();