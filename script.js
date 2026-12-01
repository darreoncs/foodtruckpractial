
let trucks = [];
let favorites = [];

let search = document.getElementById("search");
let sort = document.getElementById("sort");
let foodTrucks = document.getElementById("foodTrucks");

// Load food truck data
fetch("food.json")
    .then(response => response.json())
    .then(data => {
        trucks = data;
        showTrucks();
    })
    .catch(error => {
        foodTrucks.innerHTML = "Could not load food trucks.";
        console.log(error);
    });

// Display the food trucks
function showTrucks() {
    let searchText = search.value.toLowerCase();
    let results = [];

    for (let truck of trucks) {
        if (truck.name.toLowerCase().includes(searchText) ||
            truck.cuisine.toLowerCase().includes(searchText) ||
            truck.neighborhood.toLowerCase().includes(searchText)) {

            results.push(truck);
        }
    }

    if (sort.value === "name") {
        results.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sort.value === "rating") {
        results.sort((a, b) => b.rating - a.rating);
    }

    if (sort.value === "price") {
        results.sort((a, b) => a.price - b.price);
    }

    foodTrucks.innerHTML = "";

    for (let truck of results) {
        let heart = "♡";
        let heartClass = "heart";

        if (favorites.includes(truck.id)) {
            heart = "♥";
            heartClass = "heart active";
        }

        foodTrucks.innerHTML += `
            <div class="truck">
                <button class="${heartClass}"
                    onclick="addFavorite(${truck.id})">
                    ${heart}
                </button>

                <div class="emoji">${truck.emoji}</div>

                <h3>${truck.name}</h3>

                <p>${truck.cuisine} | ${"$".repeat(truck.price)}</p>

                <p>${truck.neighborhood}</p>

                <p class="rating">★ ${truck.rating.toFixed(1)}</p>
            </div>
        `;
    }

    document.getElementById("results").textContent =
        "Showing " + results.length + " of " + trucks.length + " trucks";

    if (results.length === 0) {
        foodTrucks.innerHTML = "No food trucks found.";
    }
}

// Add or remove a favorite
function addFavorite(id) {
    if (favorites.includes(id)) {
        let position = favorites.indexOf(id);
        favorites.splice(position, 1);
    } else {
        favorites.push(id);
    }

    document.getElementById("favoriteCount").textContent =
        favorites.length;

    showTrucks();
}

search.addEventListener("input", showTrucks);
sort.addEventListener("change", showTrucks);
