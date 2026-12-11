/*
  Pragmatic JavaScript
  Chapter 4
  Programming Assignment

  Author: Daniel
  Date: 12/10/2026
  Filename: script.js
*/

"use strict";

// In-memory "database" of movies. Each movie has a title, director,
// release year, and synopsis.
const movies = [
  {
    title: "Inception",
    director: "Christopher Nolan",
    releaseYear: 2010,
    synopsis:
      "A thief who steals secrets by entering people's dreams is offered a " +
      "chance to erase his criminal record if he can plant an idea in a " +
      "target's mind instead.",
  },
  {
    title: "The Matrix",
    director: "Lana Wachowski and Lilly Wachowski",
    releaseYear: 1999,
    synopsis:
      "A computer hacker learns that the world he lives in is a simulation " +
      "and joins a rebellion against the machines that created it.",
  },
  {
    title: "Spirited Away",
    director: "Hayao Miyazaki",
    releaseYear: 2001,
    synopsis:
      "A young girl wanders into a world of spirits and must work in a " +
      "bathhouse for gods to free herself and her parents.",
  },
  {
    title: "Jurassic Park",
    director: "Steven Spielberg",
    releaseYear: 1993,
    synopsis:
      "Visitors to an island theme park filled with cloned dinosaurs fight " +
      "to survive when the park's security systems fail.",
  },
  {
    title: "The Godfather",
    director: "Francis Ford Coppola",
    releaseYear: 1972,
    synopsis:
      "The aging head of a New York crime family hands control of his " +
      "empire to his reluctant youngest son.",
  },
];

// How long (in milliseconds) the fake network request takes
const NETWORK_DELAY = 1500;

// Simulates fetching a movie from a server. Returns a Promise that resolves
// with the matching movie object, or rejects with an error if no movie has
// that title. The search ignores upper/lower case and extra spaces.
function fetchMovie(title) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const searchTitle = title.trim().toLowerCase();
      const movie = movies.find(
        (movie) => movie.title.toLowerCase() === searchTitle
      );

      if (movie) {
        resolve(movie);
      } else {
        reject(
          new Error(
            `Sorry, "${title.trim()}" was not found. Please try another title.`
          )
        );
      }
    }, NETWORK_DELAY);
  });
}

// References to the page elements we update
const titleInput = document.getElementById("title-input");
const searchButton = document.querySelector("#movie-form button");
const loadingMessage = document.getElementById("loading-message");
const movieInfo = document.getElementById("movie-info");
const errorMessage = document.getElementById("error-message");

// Called when the user submits the form. Waits for fetchMovie to finish,
// then shows the movie's information, or an error message if it failed.
async function displayMovie(event) {
  event.preventDefault(); // stop the form from reloading the page

  const title = titleInput.value;

  // Clear out the results of any previous search
  movieInfo.hidden = true;
  errorMessage.hidden = true;

  if (title.trim() === "") {
    errorMessage.textContent = "Please enter a movie title.";
    errorMessage.hidden = false;
    return;
  }

  // Show a loading message and disable the button so the user can't start
  // a second search while this one is still waiting
  loadingMessage.textContent = `Searching for "${title.trim()}"...`;
  loadingMessage.hidden = false;
  searchButton.disabled = true;

  try {
    // Pause here until the Promise resolves (movie found) or rejects
    // (movie not found). If it rejects, we jump to the catch block.
    const movie = await fetchMovie(title);

    document.getElementById("movie-title").textContent = movie.title;
    document.getElementById("movie-director").textContent = movie.director;
    document.getElementById("movie-year").textContent = movie.releaseYear;
    document.getElementById("movie-synopsis").textContent = movie.synopsis;
    movieInfo.hidden = false;
  } catch (error) {
    errorMessage.textContent = error.message;
    errorMessage.hidden = false;
  } finally {
    // Runs whether the search succeeded or failed
    loadingMessage.hidden = true;
    searchButton.disabled = false;
  }
}

document.getElementById("movie-form").addEventListener("submit", displayMovie);

// List the available titles under the search box so the user knows what
// they can search for
document.getElementById("movie-hint").textContent =
  "Try: " + movies.map((movie) => movie.title).join(", ");
