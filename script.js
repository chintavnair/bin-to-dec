const button = document.getElementById("button");
const input = document.getElementById("userInput");
const result = document.getElementById("result");
let decimalValue;

button.addEventListener("click", function () {
    const value = input.value;
    let decimalValue;

    if (value.length > 8) {
        decimalValue = "No more than 8 digits.";
    } else {
        decimalValue = parseInt(value, 2);
    }

    result.textContent = decimalValue;
});