// Getting the elements
const container   = document.getElementById("cards-container");
const searchInput = document.getElementById("search-input");
const sortButton  = document.getElementById("sort-btn");
const resetButton = document.getElementById("reset-btn");

// Listening to a click event on a card
container.addEventListener("click", (event) => {
  // Get the closest element and walk the tree until we encounter the card
  const clickedCard = event.target.closest(".card");

  document
    .querySelectorAll(".card--selected")  // Get all selected cards
    .forEach((el) => el.classList.remove("card--selected"));  // Remove the highlighting
  
  // Add highlighting to the selected card
  clickedCard.classList.add("card--selected");
});


// Listening to the search input change
searchInput.addEventListener("input", (event) => {
  // Finding the search input field text
  const searchText = event.target.value.toLowerCase().trim();

  // Filtering the cards with the predicate: either description or title should contain the input text
  const filtered = cards.filter(
    (card) =>
      card.title.toLowerCase().includes(searchText) ||
      card.description.toLowerCase().includes(searchText)
  );

  renderCards(filtered);
});

// Listening to click on Sort button
sortButton.addEventListener("click", () => {
  // Creating a cards copy, so reset button can restore it later.
  // Comparing the cards based on the title with proper alphabetical search
  const sorted = [...cards].sort((a, b) => a.title.localeCompare(b.title));
  renderCards(sorted);
});

// Clear the search and re-render the default layout
resetButton.addEventListener("click", () => {
  searchInput.value = "";
  renderCards(cards);
});