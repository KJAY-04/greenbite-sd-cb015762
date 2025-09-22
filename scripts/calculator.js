document.getElementById("calculator-form").addEventListener("submit", function(e) {
    e.preventDefault();

    const age = parseInt(document.getElementById("age").value);
    const gender = document.getElementById("gender").value;
    const height = parseInt(document.getElementById("height").value);
    const weight = parseInt(document.getElementById("weight").value);
    const activityLevel = parseFloat(document.getElementById("activity-level").value);

    // BMR calculation
    let bmr;
    if (gender === "male") {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    const tdee = bmr * activityLevel;

    // Macronutrients calculation
    const carbs = (tdee * 0.50) / 4;
    const protein = (tdee * 0.20) / 4;
    const fat = (tdee * 0.30) / 9;

    // Display Results
    document.getElementById("bmr-result").textContent = `BMR (Basal Metabolic Rate): ${bmr.toFixed(2)} kcal/day`;
    document.getElementById("tdee-result").textContent = `TDEE (Total Daily Energy Expenditure): ${tdee.toFixed(2)} kcal/day`;
    document.getElementById("macros-result").textContent = `Macronutrients: Carbs: ${carbs.toFixed(2)}g, Protein: ${protein.toFixed(2)}g, Fat: ${fat.toFixed(2)}g`;

    // Update Progress Bars for Macronutrients
    updateProgressBar("carbs-bar", (carbs * 4) / tdee); // Carbs percentage of total TDEE
    updateProgressBar("protein-bar", (protein * 4) / tdee); // Protein percentage of total TDEE
    updateProgressBar("fat-bar", (fat * 9) / tdee); // Fat percentage of total TDEE
});

// Function to update progress bar width
function updateProgressBar(barId, value) {
    const bar = document.getElementById(barId);
    bar.innerHTML = '';  // Clear any existing content
    const progress = document.createElement("div");
    progress.style.width = `${value * 100}%`; // Set the width dynamically
    progress.style.backgroundColor = "#41d349"; // Green color for the progress bar
    bar.appendChild(progress);
}

// Function to toggle the menu on click
function toggleMenu() {
    const navList = document.getElementById("nav-list");
    navList.classList.toggle("show"); // Toggle the 'show' class to display the menu
}