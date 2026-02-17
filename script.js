// Select elements
const counterDisplay = document.getElementById('counter');
const incrementBtn = document.getElementById('incrementBtn');
const resetBtn = document.getElementById('resetBtn');

// Initialize counter
let count = 0;

// Increment function
incrementBtn.addEventListener('click', () => {
    count++;
    counterDisplay.textContent = count;
});

// Reset function
resetBtn.addEventListener('click', () => {
    count = 0;
    counterDisplay.textContent = count;
});
