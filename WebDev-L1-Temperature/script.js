const form = document.getElementById("temperatureForm");

const temperatureInput = document.getElementById("temperature");
const unitSelect = document.getElementById("unit");

const errorMessage = document.getElementById("errorMessage");

const result = document.getElementById("result");

const celsiusResult = document.getElementById("celsiusResult");
const fahrenheitResult = document.getElementById("fahrenheitResult");
const kelvinResult = document.getElementById("kelvinResult");



form.addEventListener("submit", function (event) {

    event.preventDefault();

   
    errorMessage.textContent = "";

    
    if (!temperatureInput.checkValidity()) {

        if (temperatureInput.value === "") {
            errorMessage.textContent =
                "Please enter a temperature.";
        } else {
            errorMessage.textContent =
                "Please enter a valid numeric temperature.";
        }

        result.classList.add("hidden");

        return;
    }


    const temperature = Number(temperatureInput.value);

    const unit = unitSelect.value;

    let celsius;
    let fahrenheit;
    let kelvin;


    
    if (unit === "celsius") {

        celsius = temperature;

        fahrenheit = (temperature * 9 / 5) + 32;

        kelvin = temperature + 273.15;
    }


   
    else if (unit === "fahrenheit") {

        fahrenheit = temperature;

        celsius = (temperature - 32) * 5 / 9;

        kelvin = celsius + 273.15;
    }


   
    else if (unit === "kelvin") {

        kelvin = temperature;

        celsius = temperature - 273.15;

        fahrenheit = (celsius * 9 / 5) + 32;
    }


    
    if (celsius < -273.15) {

        errorMessage.textContent =
            "Temperature cannot be below absolute zero (-273.15°C).";

        result.classList.add("hidden");

        return;
    }

    celsiusResult.textContent =
        `${celsius.toFixed(2)} °C`;

    fahrenheitResult.textContent =
        `${fahrenheit.toFixed(2)} °F`;

    kelvinResult.textContent =
        `${kelvin.toFixed(2)} K`;


    result.classList.remove("hidden");

});