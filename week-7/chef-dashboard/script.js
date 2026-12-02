/*
  Pragmatic JavaScript
  Chapter 3
  Programming Assignment

  Author: Daniel
  Date: 12/01/2026
  Filename: script.js
*/

"use strict";

// Array of chef objects. Each chef has a name, specialty, weakness,
// and restaurant location.
let chefs = [
  {
    name: "Marco Bellini",
    specialty: "Handmade pasta",
    weakness: "Desserts",
    restaurantLocation: "Chicago, IL"
  },
  {
    name: "Aiko Tanaka",
    specialty: "Sushi and sashimi",
    weakness: "Grilled meats",
    restaurantLocation: "Seattle, WA"
  },
  {
    name: "Rosa Delgado",
    specialty: "Mexican street food",
    weakness: "Baking bread",
    restaurantLocation: "Austin, TX"
  }
];

// Chance (0 to 1) that a retrieve function rejects. 0.3 = about a 30% chance.
// Refresh the page to see different combinations of fulfilled/rejected chefs.
const FAILURE_RATE = 0.3;

// Retrieves the first chef's information after a 2 second delay
function retrieveChef1() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > FAILURE_RATE) {
        resolve(chefs[0]);
      } else {
        reject("Unable to retrieve Chef 1's information. Please try again later.");
      }
      // To force a rejection every time, comment out the if/else above
      // and uncomment the line below:
      // reject("Unable to retrieve Chef 1's information. Please try again later.");
    }, 2000);
  });
}

// Retrieves the second chef's information after a 3 second delay
function retrieveChef2() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > FAILURE_RATE) {
        resolve(chefs[1]);
      } else {
        reject("Unable to retrieve Chef 2's information. Please try again later.");
      }
      // To force a rejection every time, comment out the if/else above
      // and uncomment the line below:
      // reject("Unable to retrieve Chef 2's information. Please try again later.");
    }, 3000);
  });
}

// Retrieves the third chef's information after a 4 second delay
function retrieveChef3() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() > FAILURE_RATE) {
        resolve(chefs[2]);
      } else {
        reject("Unable to retrieve Chef 3's information. Please try again later.");
      }
      // To force a rejection every time, comment out the if/else above
      // and uncomment the line below:
      // reject("Unable to retrieve Chef 3's information. Please try again later.");
    }, 4000);
  });
}

// Fills a section with a chef's information (fulfilled promise)
function displayChef(section, chef) {
  section.classList.remove("loading");
  section.innerHTML = `
    <h2>${chef.name}</h2>
    <dl class="chef-details">
      <dt>Specialty</dt>
      <dd>${chef.specialty}</dd>
      <dt>Weakness</dt>
      <dd>${chef.weakness}</dd>
      <dt>Restaurant Location</dt>
      <dd>${chef.restaurantLocation}</dd>
    </dl>
  `;
}

// Fills a section with an error message (rejected promise)
function displayError(section, chefNumber, message) {
  section.classList.remove("loading");
  section.classList.add("failed");
  section.innerHTML = `
    <h2>Chef ${chefNumber}</h2>
    <p class="error-message">${message}</p>
  `;
}

// Use Promise.allSettled so every chef's request finishes (fulfilled OR
// rejected) before the webpage is updated. Unlike Promise.all, one failed
// chef does not stop the other chefs from being displayed.
Promise.allSettled([retrieveChef1(), retrieveChef2(), retrieveChef3()]).then(
  (results) => {
    // results is in the same order as the array above, so index 0 = chef1,
    // index 1 = chef2, index 2 = chef3
    results.forEach((result, index) => {
      const chefNumber = index + 1;
      const section = document.getElementById(`chef${chefNumber}`);

      if (result.status === "fulfilled") {
        displayChef(section, result.value);
      } else {
        displayError(section, chefNumber, result.reason);
      }
    });
  }
);
