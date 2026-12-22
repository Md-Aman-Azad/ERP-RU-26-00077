// Function to perform calculator operations.

function calculate(operator) {
    var firstNumber = Number(document.getElementById("number1").value);
    var secondNumber = Number(document.getElementById("number2").value);
    var result;

    if (document.getElementById("number1").value === "" ||
        document.getElementById("number2").value === "") {
        document.getElementById("answer").innerHTML = "Please enter both numbers.";
        return;
    }

    if (operator === "+") {
        result = firstNumber + secondNumber;
    } else if (operator === "-") {
        result = firstNumber - secondNumber;
    } else if (operator === "*") {
        result = firstNumber * secondNumber;
    } else if (operator === "/") {
        if (secondNumber === 0) {
            document.getElementById("answer").innerHTML = "Cannot divide by zero.";
            return;
        }
        result = firstNumber / secondNumber;
    }

    document.getElementById("answer").innerHTML = "Result: " + result;
}

function clearFields() {
    document.getElementById("number1").value = "";
    document.getElementById("number2").value = "";
    document.getElementById("answer").innerHTML = "Result will be shown here.";
}
