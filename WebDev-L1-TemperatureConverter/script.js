
function convertTemperature() {
    const temperature = parseFloat(
        document.getElementById("temperature").value
    );

    const fromUnit = document.getElementById("fromUnit").value;
    const toUnit = document.getElementById("toUnit").value;
    const resultElement = document.getElementById("result");

    if (isNaN(temperature)) {
        resultElement.textContent = "Please enter a temperature!";
        return;
    }

    let celsius;

    // Convert input to Celsius first
    if (fromUnit === "Celsius") {
        celsius = temperature;
    } else if (fromUnit === "Fahrenheit") {
        celsius = (temperature - 32) * 5 / 9;
    } else {
        celsius = temperature - 273.15;
    }

    let result;

    // Convert Celsius to selected unit
    if (toUnit === "Celsius") {
        result = celsius;
    } else if (toUnit === "Fahrenheit") {
        result = (celsius * 9 / 5) + 32;
    } else {
        result = celsius + 273.15;
    }

    resultElement.textContent =
        "Result: " + result.toFixed(2) + " " + toUnit;
}
