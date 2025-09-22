// Handle form submission
document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();

    // Validate form fields
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        alert("Please fill in all fields.");
        return;
    }

    // Save feedback to localStorage
    const feedback = {
        name: name,
        email: email,
        message: message,
        timestamp: new Date().toISOString()
    };
    localStorage.setItem("feedback", JSON.stringify(feedback));

    // Show confirmation message
    document.getElementById("confirmation-message").style.display = "block";

    // Optionally clear the form after submission
    document.getElementById("contact-form").reset();
});

// Toggle the visibility of the answer when the question is clicked
function toggleAnswer(id) {
    const answer = document.getElementById(`answer-${id}`);
    
    // Toggle the visibility by checking the display property
    if (answer.style.display === "block") {
        answer.style.display = "none"; // Hide the answer
    } else {
        answer.style.display = "block"; // Show the answer
    }
}

// Function to toggle the menu on click
function toggleMenu() {
    const navList = document.getElementById("nav-list");
    navList.classList.toggle("show"); // Toggle the 'show' class to display the menu
}