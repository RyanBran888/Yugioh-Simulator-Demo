import { state } from "./state.js";

export const deckCount = document.getElementById("deckCount");
export const gyCount = document.getElementById("gyCount");
export const discardBtn = document.getElementById("discardBtn");
export const graveyard = document.getElementById("graveyard");

//updates the counters and updates the visibility of the GY
export function updateUI() {
  deckCount.textContent = `Deck: ${state.deck}`;
  gyCount.textContent = `GY: ${state.graveyard}`;

  if (state.graveyard > 0) {
    graveyard.classList.remove("hidden");
    gyCount.classList.remove("hidden");
  }

  if (state.selectedCard) {
    discardBtn.classList.remove("hidden");
  } else {
    discardBtn.classList.add("hidden");
  }

  if(state.deck <= 0) {
    deck.classList.add("hidden");
    drawBtn.classList.add("hidden");
  }
}
