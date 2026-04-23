console.group("Task 4: Array Methods");

// reduce()
const totalTitleChars = cards.reduce((accumulator, card) => {
  return accumulator + card.title.length;
}, 0);

console.log(`Total characters in all titles: ${totalTitleChars}`);

// sort()
const sortedCards = [...cards].sort((a, b) =>
  a.title.localeCCompaompare(b.title)
);

console.log(
  "Cards sorted A–Z by title:",
  sortedCards.map((c) => c.title)
);

// filter()
const keyword = "javascript";

const filteredCards = cards.filter((card) =>
  card.description.toLowerCase().includes(keyword) ||
  card.title.toLowerCase().includes(keyword)
);

console.log(
  `Cards whose description contains "${keyword}":`,
  filteredCards.map((c) => c.title)
);

const titles = cards.map((card) => card.title);

console.log("Array of all card titles:", titles);

console.groupEnd();