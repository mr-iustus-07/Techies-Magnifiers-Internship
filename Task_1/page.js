function filterFood(category) {
  const cards = document.querySelectorAll(".food-card");

  cards.forEach(card => {
    const cardCategory = card.getAttribute("data-category");

    if (category === "all" || cardCategory === category) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}
