import { state } from "./state.js";
import { addCardToHand } from "./hand.js";
import { updateUI } from "./ui.js";

//draws cards
export function drawCard() {
  if (state.deck <= 0) return;
  state.deck--;
  addCardToHand();
  updateUI();
}
