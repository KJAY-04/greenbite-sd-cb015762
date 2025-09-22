// Sample workout data
const exercises = {
    arms: [
        { name: "Push-ups", category: "arms", description: "Perform push-ups for 30 seconds.", equipment: "none" },
        { name: "Bicep Curls", category: "arms", description: "Use dumbbells for bicep curls for 30 seconds.", equipment: "dumbbells" },
        { name: "Tricep Dips", category: "arms", description: "Use a chair to perform tricep dips.", equipment: "none" },
        { name: "Barbell Curl", category: "arms", description: "Perform barbell curls for 30 seconds.", equipment: "barbells" }
    ],
    legs: [
        { name: "Squats", category: "legs", description: "Do squats for 30 seconds.", equipment: "none" },
        { name: "Lunges", category: "legs", description: "Do lunges for 30 seconds.", equipment: "none" },
        { name: "Leg Raises", category: "legs", description: "Perform leg raises for 30 seconds.", equipment: "none" },
        { name: "Barbell Squat", category: "legs", description: "Perform barbell squats for 30 seconds.", equipment: "barbells" }
    ],
    "full-body": [
        { name: "Burpees", category: "full-body", description: "Do burpees for 30 seconds.", equipment: "none" },
        { name: "Jumping Jacks", category: "full-body", description: "Do jumping jacks for 30 seconds.", equipment: "none" },
        { name: "Mountain Climbers", category: "full-body", description: "Perform mountain climbers for 30 seconds.", equipment: "none" },
        { name: "Barbell Clean and Press", category: "full-body", description: "Perform barbell clean and press for 30 seconds.", equipment: "barbells" }
    ]
};

// Event listener for form submission to generate workout plan
document.getElementById("workout-form").addEventListener("submit", function(e) {
    e.preventDefault();

    const bodyPart = document.getElementById("body-part").value;
    const equipment = document.getElementById("equipment").value;

    generateWorkoutPlan(bodyPart, equipment);
});

// Function to generate the workout plan
function generateWorkoutPlan(bodyPart, equipment) {
    const workoutList = exercises[bodyPart];  // Get exercises for the selected body part
    const workoutContainer = document.getElementById("exercise-list");

    workoutContainer.innerHTML = '';  // Clear existing workout plan

    let foundExercises = false;  // Flag to check if we find any exercises

    workoutList.forEach((exercise, index) => {
        // Check if the exercise matches the selected equipment
        if (equipment === "none" || exercise.equipment === equipment) {
            const exerciseCard = document.createElement("div");
            exerciseCard.classList.add("workout-card");

            // Display exercise details and add a timer for each exercise
            exerciseCard.innerHTML = `
                <h4>${exercise.name}</h4>
                <p>${exercise.description}</p>
                <div class="exercise-timer" id="timer-${index}">00:30</div> <!-- Timer for this exercise -->
                <button onclick="startExercise(${index})">Start Exercise</button>
            `;

            workoutContainer.appendChild(exerciseCard);
            foundExercises = true; // Mark that we've found at least one exercise
        }
    });

    // If no exercises match the filters, display a message
    if (!foundExercises) {
        workoutContainer.innerHTML = "<p>No exercises available for the selected filters.</p>";
    }
}

let exerciseTimers = {}; // Object to track timers for each exercise

// Function to start the countdown timer for each exercise
function startExercise(exerciseIndex) {
    const timerElement = document.getElementById(`timer-${exerciseIndex}`);
    let remainingTime = 30; // Default time for each exercise (30 seconds)

    // Set the timer for this exercise to start
    exerciseTimers[exerciseIndex] = setInterval(function() {
        if (remainingTime <= 0) {
            clearInterval(exerciseTimers[exerciseIndex]);
            timerElement.textContent = "00:00";
            alert(`Exercise ${exerciseIndex + 1} complete!`);
        } else {
            remainingTime--;
            let minutes = Math.floor(remainingTime / 60);
            let seconds = remainingTime % 60;
            timerElement.textContent = `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
        }
    }, 1000);
}

// Function to toggle the menu on click
function toggleMenu() {
    const navList = document.getElementById("nav-list");
    navList.classList.toggle("show"); // Toggle the 'show' class to display the menu
}