// Store recipes in JavaScript object
const recipes = [
    {
        id: 1,
        name: "Avocado Salad",
        category: "Salad",
        description: "A healthy breakfast option with fresh avocado, leafy greens, and a light dressing.",
        image: "/assets/images/recipe1.webp",
        ingredients: ["1 Avocado", "1 Tomato", "1 Cucumber", "1 Cup of Mixed Greens", "Olive Oil", "Lemon Juice"],
        steps: [
            "Cut the avocado into slices.",
            "Chop the tomato and cucumber.",
            "Combine the vegetables in a bowl.",
            "Drizzle olive oil and lemon juice.",
            "Toss everything together and serve."
        ],
        nutrition: {
            calories: 200,
            protein: "3g",
            fat: "18g",
            carbs: "12g"
        }
    },
    {
        id: 2,
        name: "Grilled Chicken",
        category: "Main Course",
        description: "Grilled chicken served with roasted veggies for a high-protein, low-carb meal.",
        image: "/assets/images/recipe2.webp",
        ingredients: ["1 Chicken Breast", "1 Bell Pepper", "1 Zucchini", "Olive Oil", "Salt", "Pepper"],
        steps: [
            "Season the chicken with salt and pepper.",
            "Grill the chicken until cooked through.",
            "Roast the bell pepper and zucchini in the oven.",
            "Serve the grilled chicken with roasted veggies."
        ],
        nutrition: {
            calories: 400,
            protein: "35g",
            fat: "15g",
            carbs: "10g"
        }
    },
    {
        id: 3,
        name: "Smoothie Bowl",
        category: "Breakfast",
        description: "A refreshing smoothie bowl topped with fresh fruits, seeds, and granola.",
        image: "/assets/images/recipe3.webp",
        ingredients: ["1 Banana", "1 Cup Mixed Berries", "1/2 Cup Greek Yogurt", "1/4 Cup Granola", "Chia Seeds"],
        steps: [
            "Blend the banana, mixed berries, and Greek yogurt.",
            "Pour into a bowl and top with granola and chia seeds.",
            "Serve immediately and enjoy!"
        ],
        nutrition: {
            calories: 300,
            protein: "5g",
            fat: "8g",
            carbs: "50g"
        }
    },
    {
        id: 4,
        name: "Quinoa Salad",
        category: "Salad",
        description: "Healthy quinoa salad with chickpeas, cucumber, and a lemon vinaigrette.",
        image: "/assets/images/recipe4.webp",
        ingredients: ["1 Cup Quinoa", "1 Cup Chickpeas", "1 Cucumber", "Lemon Juice", "Olive Oil", "Parsley"],
        steps: [
            "Cook quinoa according to package instructions.",
            "Chop cucumber and parsley.",
            "Combine quinoa, chickpeas, cucumber, and parsley in a bowl.",
            "Drizzle with olive oil and lemon juice, and toss to combine."
        ],
        nutrition: {
            calories: 350,
            protein: "15g",
            fat: "10g",
            carbs: "45g"
        }
    },
    {
        id: 5,
        name: "Oatmeal with Berries",
        category: "Breakfast",
        description: "Warm oatmeal topped with fresh berries, nuts, and a drizzle of honey.",
        image: "/assets/images/recipe5.webp",
        ingredients: ["1/2 Cup Oats", "1/4 Cup Almonds", "1/4 Cup Blueberries", "1 Tbsp Honey", "1 Cup Almond Milk"],
        steps: [
            "Cook the oats with almond milk according to package instructions.",
            "Top the oatmeal with almonds, blueberries, and a drizzle of honey.",
            "Serve warm and enjoy!"
        ],
        nutrition: {
            calories: 250,
            protein: "8g",
            fat: "12g",
            carbs: "30g"
        }
    }
];

// Function to display all recipes initially
function displayRecipes(recipesToDisplay) {
    const recipeList = document.getElementById('recipe-list');
    recipeList.innerHTML = ''; // Clear any existing cards

    recipesToDisplay.forEach(recipe => {
        const recipeCard = document.createElement('div');
        recipeCard.classList.add('recipe-card');
        recipeCard.onclick = () => openRecipeModal(recipe.id); // Open modal on click
        
        recipeCard.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.name}">
            <h3>${recipe.name}</h3>
            <p>${recipe.description}</p>
        `;
        
        recipeList.appendChild(recipeCard);
    });
}

// Function to filter recipes based on name or category
function filterRecipes() {
    const searchTerm = document.getElementById('search').value.toLowerCase();
    const selectedCategory = document.getElementById('category-select').value.toLowerCase();

    // Filter recipes by name and category
    const filteredRecipes = recipes.filter(recipe => {
        const matchesName = recipe.name.toLowerCase().includes(searchTerm);
        const matchesCategory = selectedCategory === "" || recipe.category.toLowerCase() === selectedCategory;
        return matchesName && matchesCategory;
    });

    // Display the filtered recipes
    displayRecipes(filteredRecipes);
}

// Function to open the recipe modal (show details for the selected recipe)
function openRecipeModal(recipeId) {
    const recipe = recipes.find(r => r.id === recipeId); // Get recipe details

    // Populate the modal with the recipe details
    document.getElementById('recipe-name').textContent = recipe.name;
    
    // Ingredients
    const ingredientsList = document.getElementById('recipe-ingredients');
    ingredientsList.innerHTML = '';
    recipe.ingredients.forEach(ingredient => {
        const li = document.createElement('li');
        li.textContent = ingredient;
        ingredientsList.appendChild(li);
    });

    // Steps
    const stepsList = document.getElementById('recipe-steps');
    stepsList.innerHTML = '';
    recipe.steps.forEach(step => {
        const li = document.createElement('li');
        li.textContent = step;
        stepsList.appendChild(li);
    });

    // Nutrition info
    document.getElementById('nutrition-calories').textContent = recipe.nutrition.calories;
    document.getElementById('nutrition-protein').textContent = recipe.nutrition.protein;
    document.getElementById('nutrition-fat').textContent = recipe.nutrition.fat;
    document.getElementById('nutrition-carbs').textContent = recipe.nutrition.carbs;

    // Display the modal
    document.getElementById('recipe-modal').style.display = 'block';
}

// Close modal when clicking the close button
document.querySelector('.close-btn').addEventListener('click', () => {
    document.getElementById('recipe-modal').style.display = 'none';
});

// Close modal when clicking outside of the modal content
window.addEventListener('click', (e) => {
    if (e.target === document.getElementById('recipe-modal')) {
        document.getElementById('recipe-modal').style.display = 'none';
    }
});

// Display all recipes when the page loads
window.onload = () => displayRecipes(recipes);  // Show all recipes initially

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