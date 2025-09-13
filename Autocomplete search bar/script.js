const suggestionsList = [
  "Profile",
  "Accounts",
  "Search",
  "Cherry",
  "Coconut",
  "Grape",
  "Kiwi",
  "Lemon",
  "Mango",
  "Orange",
  "Peach",
  "Pineapple",
  "Strawberry",
  "Watermelon"
];

const searchInput = document.getElementById("search");
const suggestionsBox = document.getElementById("suggestions");

searchInput.addEventListener("input", () => {
  const input = searchInput.value.toLowerCase();
  suggestionsBox.innerHTML = "";

  if (input.length === 0) return;

  const filtered = suggestionsList.filter(item =>
    item.toLowerCase().includes(input)
  );

  filtered.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    li.addEventListener("click", () => {
      searchInput.value = item;
      suggestionsBox.innerHTML = "";
    });
    suggestionsBox.appendChild(li);
  });
});
