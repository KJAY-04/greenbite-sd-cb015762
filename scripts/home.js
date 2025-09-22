// Store slogans in JavaScript
const slogans = [
    "\"Eat healthy, live healthy!\"",
    "\"Wellness is a journey, not a destination.\"",
    "\"Your body deserves the best.\"",
    "\"Take care of your body, it's the only place you have to live.\""
];

// Select the container where the slogans will be added
const sloganContainer = document.getElementById('slogan-container');

// Create p elements for each slogan and append them to the container
slogans.forEach((sloganText, index) => {
    const pElement = document.createElement('p'); // Create a new p element for each slogan
    pElement.classList.add('slogan'); // Add the 'slogan' class for styling
    pElement.textContent = sloganText; // Set the text of the slogan
    sloganContainer.appendChild(pElement); // Append the slogan to the container
});

let currentSloganIndex = 0;

// Function to show the current slogan
function showSlogan(index) {
    const sloganElements = document.querySelectorAll(".slogan");

    // Set all slogans' opacity to 0
    sloganElements.forEach(slogan => {
        slogan.style.opacity = 0; // Make all slogans invisible initially
    });

    // Change the text content and fade in the current slogan
    sloganElements[index].style.opacity = 1; // Fade in the current slogan
}

// Show the first slogan initially
showSlogan(currentSloganIndex);

// Change slogans every 5 seconds
setInterval(() => {
    currentSloganIndex = (currentSloganIndex + 1) % slogans.length;
    showSlogan(currentSloganIndex);
}, 5000); // Every 5 seconds

// Health tips of the day (stored in an array)
const tips = [
    "Drink plenty of water throughout the day.",
    "Get at least 7 hours of sleep each night.",
    "Try to incorporate more vegetables into your meals.",
    "Exercise regularly to maintain a healthy lifestyle.",
    "Avoid sugary drinks and opt for healthier beverages.",
    "Practice mindfulness to reduce stress and improve mental health.",
    "Make time for family and friends to nurture your emotional health."
];

// Get today's date
const today = new Date();

// Get the day of the year (0-6, representing Sunday-Saturday)
const dayOfWeek = today.getDay();  // 0 = Sunday, 1 = Monday, etc.

// Choose the health tip based on the day of the week
const dailyTip = tips[dayOfWeek];  // Tips will rotate based on the day of the week

// Update the health tip of the day in the HTML
document.getElementById("daily-tip").textContent = dailyTip;

// Newsletter subscription
document.getElementById("subscribe-form").addEventListener("submit", function(e) {
    e.preventDefault();
    const email = document.getElementById("email").value;
    localStorage.setItem("subscribedEmail", email);
    alert("Thank you for subscribing!");
});

// Function to toggle the menu on click
function toggleMenu() {
    const navList = document.getElementById("nav-list");
    navList.classList.toggle("show"); // Toggle the 'show' class to display the menu
}