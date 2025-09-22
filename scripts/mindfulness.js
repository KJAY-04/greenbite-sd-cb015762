let timerInterval;
let isTimerRunning = false;
let remainingTime = 10 * 60; // Default to 10 minutes (600 seconds)
let isSoundPlaying = { 'rain': false, 'ocean': false, 'forest': false }; // Track which sounds are playing
let audio = new Audio();
let isInhalePhase = true;  // Track whether it's inhale or exhale phase

// Function to update the timer display
function updateTimerDisplay() {
    let minutes = Math.floor(remainingTime / 60);
    let seconds = remainingTime % 60;
    document.getElementById("timer").textContent = `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

// Function to update the breathing phase (Inhale/Exhale)
function updateBreathingPhase() {
    const breathText = document.getElementById("breath-in-out");
    const breathCircle = document.getElementById("breath-circle");

    if (isInhalePhase) {
        breathText.textContent = "Inhale...";  // Set text to "Inhale..."
        breathCircle.style.transform = "scale(2)";  // Circle becomes bigger
    } else {
        breathText.textContent = "Exhale...";  // Set text to "Exhale..."
        breathCircle.style.transform = "scale(1)";  // Circle becomes smaller
    }
}

// Function to start/stop the Pomodoro timer
function startPomodoro() {
    const breathCircle = document.getElementById("breath-circle");

    if (isTimerRunning) {
        clearInterval(timerInterval);
        isTimerRunning = false;
        document.getElementById("start-stop-btn").textContent = "Start Pomodoro Timer";
        breathCircle.style.animation = "none"; // Stop the circle animation
        isInhalePhase = true; // Reset to Inhale phase when timer is stopped
    } else {
        remainingTime = document.getElementById("session-time").value * 60;  // Get time from input in minutes
        updateTimerDisplay();
        updateBreathingPhase();

        // Start breathing animation when the timer begins
        breathCircle.style.animation = "inhale-exhale 10s infinite";  // Start animation

        timerInterval = setInterval(function() {
            if (remainingTime <= 0) {
                clearInterval(timerInterval);
                isTimerRunning = false;
                document.getElementById("start-stop-btn").textContent = "Start Pomodoro Timer";
                breathCircle.style.animation = "none"; // Stop the animation when timer finishes
                alert("Pomodoro session finished!");
            } else {
                remainingTime--;
                updateTimerDisplay();
                
                // Update the breathing phase every 5 seconds (sync inhale/exhale with circle)
                if (remainingTime % 5 === 0) {
                    isInhalePhase = !isInhalePhase;  // Toggle between inhale/exhale
                    updateBreathingPhase();
                }
            }
        }, 1000);

        isTimerRunning = true;
        document.getElementById("start-stop-btn").textContent = "Stop Pomodoro Timer";
    }
}

// Function to toggle the sound (ambient sound) on/off
function toggleSound(soundType) {
    if (isSoundPlaying[soundType]) {
        audio.pause();
        isSoundPlaying[soundType] = false; // Stop current sound if it's already playing
    } else {
        switch (soundType) {
            case 'rain':
                audio.src = '/assets/audio/rain.mp3';  // Replace with actual audio path
                break;
            case 'ocean':
                audio.src = '/assets/audio/ocean.mp3'; // Replace with actual audio path
                break;
            case 'forest':
                audio.src = '/assets/audio/forest.mp3'; // Replace with actual audio path
                break;
        }
        audio.loop = true;
        audio.play();
        isSoundPlaying[soundType] = true; // Mark the selected sound as playing
    }
}

// Event listener for form submission
document.getElementById("subscribe-form").addEventListener("submit", function(e) {
    e.preventDefault();
    const email = document.getElementById("email").value;
    localStorage.setItem("subscribedEmail", email);
    alert("Thank you for subscribing!");
});

// Initialize the timer display and breathing phase
updateTimerDisplay();
updateBreathingPhase();

// Set initial circle size to small on page load
const breathCircle = document.getElementById("breath-circle");
breathCircle.style.transform = "scale(1)";  // Ensure it starts small
breathCircle.style.animation = "none";  // Stop animation until start button is clicked

// Function to toggle the menu on click
function toggleMenu() {
    const navList = document.getElementById("nav-list");
    navList.classList.toggle("show"); // Toggle the 'show' class to display the menu
}