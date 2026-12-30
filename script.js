const display = document.getElementById('display');

function appendToDisplay(value) {
    // Clear any error messages before typing new numbers
    if (display.value === 'Error') {
        display.value = '';
    }
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function calculateResult() {
    try {
        // Prevent evaluating an empty display
        if (display.value.trim() === '') return;

        // Calculate the math expression
        const result = Function(`'use strict'; return (${display.value})`)();

        // Catch division by zero or invalid math (like 0/0)
        if (!isFinite(result) || isNaN(result)) {
            display.value = 'Error';
        } else {
            display.value = result;
        }
    } catch (error) {
        // Catch syntax errors (like "5++5")
        display.value = 'Error';
    }
}
