/*
In script.js :
Import the function from the module
Write a showDestination() function that:
Reads the selected country from the dropdown
Gets the travel data
Updates the result container with emoji + fact
Register the function to the window so it works on click
*/
import { country } from './travelPlanner.js';

function showDestination() {
  const nameInput = document.getElementById('countrySelect').value;
  const funFact = country(nameInput);

  document.getElementById('travelInfo').innerHTML = `Fun Fact: ${funFact}`;
}
window.showDestination = showDestination;
