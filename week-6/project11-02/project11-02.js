"use strict";
/*    JavaScript 7th Edition
      Chapter 11
      Project 11-02

      Project to city and state information from a provided postal code
      Author: Daniel Topete
      Date:   11/26/2026

      Filename: project11-02.js
*/

let postalCode = document.getElementById("postalCode");
let place = document.getElementById("place");
let region = document.getElementById("region");
let country = document.getElementById("country");

postalCode.onblur = function () {
  // Get the postal code and country values
  let codeValue = postalCode.value;
  let countryValue = country.value;

  // Clear the place and region fields
  place.value = "";
  region.value = "";

  // Request the place and region from the Zippopotam.us API
  fetch(`http://api.zippopotam.us/${countryValue}/${codeValue}`)
    .then((response) => response.json())
    .then((json) => {
      place.value = json.places[0]["place name"];
      region.value = json.places[0]["state abbreviation"];
    })
    .catch((error) => console.log(error));
};
