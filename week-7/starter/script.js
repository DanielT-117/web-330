"use strict";

const chefs = [
  { name: "Chef A", specialty: "Italian cuisine", location: "New York" },
  { name: "Chef B", specialty: "French cuisine", location: "Paris" },
  { name: "Chef C", specialty: "Japanese cuisine", location: "Tokyo" },
];

let currentChef;

function retrieveChef(index, delay) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(chefs[index]), delay);
  });
}

async function loadChefs() {
  const requests = [600, 900, 1200].map(async (delay, index) => {
    try {
      return await retrieveChef(index, delay);
    } catch {
      return null;
    }
  });

  const retrievedChefs = await Promise.all(requests);

  for (const [index, chef] of retrievedChefs.entries()) {
    if (chef === null) {
      continue;
    }

    currentChef = chef;
    const el = document.getElementById(`chef${index + 1}`);
    el.innerHTML = `<h2>${currentChef.name}</h2>
                    <p>Specialty: ${currentChef.specialty}</p>
                    <p>Location: ${currentChef.location}</p>`;
  }
}

loadChefs();
