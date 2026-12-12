// Get saved favourites from local storage

let favourites = JSON.parse(
    localStorage.getItem("favourites")
) || [];


// Save favourites

function saveFavourites() {

    localStorage.setItem(
        "favourites",
        JSON.stringify(favourites)
    );

}


// Update the favourites counter

function updateCount() {

    let count = document.getElementById("favouriteCount");

    if (count) {

        count.textContent = favourites.length;

    }

}

updateCount();


// Add attractions to favourites

let favouriteButtons = document.querySelectorAll(
    ".favourite-button"
);

favouriteButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let name = button.dataset.name;

        let status = document.getElementById("statusMessage");

        if (!favourites.includes(name)) {

            favourites.push(name);

            saveFavourites();

            updateCount();

            status.textContent = name + " added to favourites.";

        } else {

            status.textContent = name + " is already saved.";

        }

    });

});


// Display saved favourites

function displayFavourites() {

    let list = document.getElementById("favouritesList");

    if (!list) {

        return;

    }

    list.innerHTML = "";

    if (favourites.length === 0) {

        list.textContent = "You have no saved attractions.";

    }

    favourites.forEach(function(name, index) {

        let item = document.createElement("div");

        item.className = "favourite-item";

        let title = document.createElement("h3");

        title.textContent = name;

        let removeButton = document.createElement("button");

        removeButton.textContent = "Remove";

        removeButton.className = "remove-button";

        removeButton.addEventListener("click", function() {

            favourites.splice(index, 1);

            saveFavourites();

            updateCount();

            displayFavourites();

        });

        item.appendChild(title);

        item.appendChild(removeButton);

        list.appendChild(item);

    });

}

displayFavourites();


// Show and hide attraction details

let detailsButtons = document.querySelectorAll(
    ".details-button"
);

detailsButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let details = button.nextElementSibling;

        if (details.hidden) {

            details.hidden = false;

            button.textContent = "Hide Details";

            button.setAttribute("aria-expanded", "true");

        } else {

            details.hidden = true;

            button.textContent = "View Details";

            button.setAttribute("aria-expanded", "false");

        }

    });

});


// Search and category filter

let searchInput = document.getElementById("searchInput");

let categoryFilter = document.getElementById("categoryFilter");

let attractionCards = document.querySelectorAll(
    ".attractions-grid .attraction-card"
);


function filterAttractions() {

    let searchText = searchInput.value.toLowerCase().trim();

    let selectedCategory = categoryFilter.value;

    let visibleCount = 0;

    attractionCards.forEach(function(card) {

        let attractionText = card.textContent.toLowerCase();

        let category = card.dataset.category;

        let matchesSearch = attractionText.includes(searchText);

        let matchesCategory =
            selectedCategory === "all" ||
            selectedCategory === category;

        if (matchesSearch && matchesCategory) {

            card.hidden = false;

            visibleCount++;

        } else {

            card.hidden = true;

        }

    });

    document.getElementById("noResults").hidden =
        visibleCount !== 0;

}


if (searchInput && categoryFilter) {

    searchInput.addEventListener("input", filterAttractions);

    categoryFilter.addEventListener("change", filterAttractions);

}


// Contact form validation

let contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("fullName").value.trim();

        let email = document.getElementById("email");

        let subject = document.getElementById("subject").value.trim();

        let message = document.getElementById("message").value.trim();

        let formMessage = document.getElementById("formMessage");

        if (name === "" ||
            email.value.trim() === "" ||
            subject === "" ||
            message === "") {

            formMessage.textContent =
                "Please complete all fields.";

            formMessage.style.color = "#b91c1c";

        } else if (!email.validity.valid) {

            formMessage.textContent =
                "Please enter a valid email address.";

            formMessage.style.color = "#b91c1c";

        } else if (message.length < 10) {

            formMessage.textContent =
                "Your message must contain at least 10 characters.";

            formMessage.style.color = "#b91c1c";

        } else {

            formMessage.textContent =
                "Your enquiry has been successfully validated.";

            formMessage.style.color = "green";

            contactForm.reset();

        }

    });

}