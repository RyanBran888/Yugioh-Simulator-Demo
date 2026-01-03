import { state } from "./state.js";
import { updateUI } from "./ui.js";

//zone creation
export function createZones() {

  for (let i = 0; i < 5; i++) {
    const zone = document.createElement("div")
    zone.className = "zone"
    zone.id = `zone-${i}`

    //moves to the correct zone on click
    zone.onclick = () => {
      if (!state.selectedCard) return

      const card = state.selectedCard

      zone.appendChild(card)

      card.style.position = "static"
      card.style.left = ""
      card.style.top = ""

      card.classList.remove("selected")
      state.selectedCard = null

      updateUI()
    }

    zones.appendChild(zone)
  }
}

