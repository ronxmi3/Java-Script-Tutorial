// Select all buttons
const buttons = document.querySelectorAll('.Buttock');

// Select input and message elements
const SearchBarInput = document.querySelector('.Price');
const MessageElement = document.querySelector('.message');

// Button toggle logic
buttons.forEach((button) => {
    button.onclick = function () {

        // If clicked button is already active → turn it off
        if (this.classList.contains('TurnedOn')) {
            this.classList.remove('TurnedOn');
        } else {
            // Turn off any previously active button
            const PreviousButton = document.querySelector('.TurnedOn');
            if (PreviousButton) {
                PreviousButton.classList.remove('TurnedOn');
            }

            // Activate the clicked button
            this.classList.add('TurnedOn');
        }
    };
});

// Input validation logic
SearchBarInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        const value = Number(SearchBarInput.value);

        if (!isNaN(value) && value > 0) {
            MessageElement.innerHTML = '';
            console.log('Valid Number Greater Than Zero');
        } else {
            MessageElement.innerHTML = 'Error: Please enter a number greater than 0';
        }
    }
});
