import { drawCard } from "./deck.js";
import { discardSelected } from "./hand.js";
import { createZones } from "./zones.js";
import { updateUI, discardBtn } from "./ui.js";

//main code handler

document.getElementById("drawBtn").onclick = drawCard;
discardBtn.onclick = discardSelected;

createZones();
updateUI();
