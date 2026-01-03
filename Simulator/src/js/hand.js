import { state } from "./state.js";
import { updateUI } from "./ui.js";

const hand = document.getElementById("hand");

//adds the drawn card to the hand and then evens it out
export function addCardToHand() {
  const card = document.createElement("div");
  card.className = "hand-card";

  card.onclick = () => {
    document.querySelectorAll(".hand-card").forEach(c =>
      c.classList.remove("selected")
    );
    card.classList.add("selected");
    state.selectedCard = card;
    updateUI();
  };

  hand.appendChild(card);
}

//discards the selected card from the hand and then evens it out
export function discardSelected() {
  if (!state.selectedCard) return;

  state.selectedCard.remove();
  state.selectedCard = null;
  state.graveyard++;
  updateUI();
}
