function renderCards(cardsArray) {
  const container = document.getElementById("cards-container");

  container.innerHTML = "";

  cardsArray.forEach((card) => {
    // Crearting an empty div with a card class from CSS
    const cardEl = document.createElement("div");
    cardEl.classList.add("card");
    cardEl.dataset.id = card.id;

    // Creating an img, setting src to url, setting a card class to CSS
    const img = document.createElement("img");
    img.src = card.imageUrl;
    img.alt = card.title;
    img.classList.add("card__image");

    // Creating an empty div for the body
    const body = document.createElement("div");
    body.classList.add("card__body");

    // Creating an h3, setting it's title and adding a CSS class
    const title = document.createElement("h3");
    title.classList.add("card__title");
    title.textContent = card.title;

    // Creating a p, setting it's title to the description and adding a CSS class
    const description = document.createElement("p");
    description.classList.add("card__description");
    description.textContent = card.description;

    // Creating an a, setting href to the URL
    const link = document.createElement("a");
    link.classList.add("card__link");
    link.href = card.link;
    link.target = "_blank";  // Opens a link in a new tab
    link.textContent = "Open Course";

    // Assembling card body
    body.appendChild(title);
    body.appendChild(description);
    body.appendChild(link);

    // Assembling the card
    cardEl.appendChild(img);
    cardEl.appendChild(body);

    container.appendChild(cardEl);
  });
}

renderCards(cards);