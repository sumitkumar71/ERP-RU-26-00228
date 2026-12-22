// Get input values
function getNumbers() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);

    if (document.getElementById("num1").value === "" ||
        document.getElementById("num2").value === "") {
        document.getElementById("result").innerText =
            "Please enter both numbers";
        return null;
    }

    return [a, b];
}

// Addition
function addition() {
    let numbers = getNumbers();
    if (numbers === null) return;

    let result = numbers[0] + numbers[1];
    showResult(result);
}

// Subtraction
function subtraction() {
    let numbers = getNumbers();
    if (numbers === null) return;

    let result = numbers[0] - numbers[1];
    showResult(result);
}

// Multiplication
function multiplication() {
    let numbers = getNumbers();
    if (numbers === null) return;

    let result = numbers[0] * numbers[1];
    showResult(result);
}

// Division
function division() {
    let numbers = getNumbers();
    if (numbers === null) return;

    if (numbers[1] === 0) {
        document.getElementById("result").innerText =
            "Cannot divide by zero";
        return;
    }

    let result = numbers[0] / numbers[1];
    showResult(result);
}

// Display result
function showResult(value) {
    document.getElementById("result").innerText =
        "Result: " + value;
}

// Button click events
document.getElementById("add").addEventListener("click", addition);

document.getElementById("subtract").addEventListener("click", subtraction);

document.getElementById("multiply").addEventListener("click", multiplication);

document.getElementById("divide").addEventListener("click", division);

// Reset calculator
document.getElementById("reset").addEventListener("click", function() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("result").innerText = "Result: 0";
});