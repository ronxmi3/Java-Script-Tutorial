// Select the display
const display = document.querySelector('.Display');

// Select all number buttons
const digitButtons = document.querySelectorAll('.Digits');

const AnswerButton = document.querySelector('.Answer')
// Select operator buttons
const operatorButtons = document.querySelectorAll('.BODMAS');

// Select clear button
const clearButton = document.querySelector('.Clear');

// This string stores the full math expression (e.g. "12+3*4")
let expression = "";

/* =========================
   HANDLE DIGITS & DOT
========================= */
digitButtons.forEach(button => {
    button.addEventListener('click', () => {

        // If '=' is pressed, calculate result
        if (button.innerText === '=') {
            try {
                // eval() calculates the expression using BODMAS
                expression = eval(expression).toString();
                display.value = expression;
                answer = expression
                expression = "";
            } catch {
                display.value = "Error";
                expression = "";
            }
            return;
        }

        // Add number or dot to expression
        expression += button.innerText;
        display.value = expression;
    });
});

/* =========================
   HANDLE OPERATORS
========================= */
operatorButtons.forEach(button => {
    button.addEventListener('click', () => {

        // Prevent two operators in a row
        const lastChar = expression.slice(-1);
        if ("+-*/".includes(lastChar)) return;

        expression += button.innerText;
        display.value = expression;
    });
});

/* =========================
   HANDLE CLEAR
========================= */
clearButton.addEventListener('click', () => {
    expression = "";
    display.value = "";
});
AnswerButton.addEventListener('click',()  => {
    expression = answer
    display.value = expression
})
