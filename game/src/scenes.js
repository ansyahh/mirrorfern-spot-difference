// Scene catalogue for Mirrorfern. Coordinates live in one panel's own
// 600x520 space, so a difference can be clicked in either picture.
export const PANEL = { w: 600, h: 520, top: 118, leftX: 24, rightX: 656 };

export const SCENES = [
  {
    id: "conservatory",
    name: "Fernlight Conservatory",
    subtitle: "Glass, ferns and one smug frog",
    seconds: 150,
    accent: "#7fd08a",
    diffs: [
      { id: "sun-ray", x: 512, y: 74, r: 34, label: "a sun ray went missing" },
      { id: "butterfly-dot", x: 392, y: 150, r: 30, label: "the butterfly lost a wing dot" },
      { id: "hanging-leaf", x: 118, y: 132, r: 34, label: "a hanging leaf vanished" },
      { id: "lantern-glow", x: 286, y: 104, r: 30, label: "one lantern went dark" },
      { id: "sign-arrow", x: 84, y: 330, r: 36, label: "the sign now points the other way" },
      { id: "frog-hat", x: 452, y: 392, r: 34, label: "the frog changed its hat" },
      { id: "can-flower", x: 196, y: 438, r: 34, label: "a flower grew in the watering can" },
      { id: "pot-stripe", x: 330, y: 452, r: 38, label: "the big pot lost a stripe" },
    ],
  },
  {
    id: "observatory",
    name: "Observatory Ridge",
    subtitle: "Cold air, warm windows, patient stars",
    seconds: 180,
    accent: "#9db8ff",
    diffs: [
      { id: "moon-crater", x: 496, y: 82, r: 36, label: "a moon crater filled in" },
      { id: "bright-star", x: 150, y: 76, r: 28, label: "the brightest star blinked out" },
      { id: "comet-tail", x: 330, y: 112, r: 40, label: "the comet tail grew longer" },
      { id: "cabin-window", x: 118, y: 318, r: 32, label: "a cabin window went dark" },
      { id: "scope-band", x: 402, y: 268, r: 36, label: "the telescope band changed colour" },
      { id: "owl-eyes", x: 540, y: 300, r: 32, label: "the owl closed its eyes" },
      { id: "scarf", x: 238, y: 404, r: 34, label: "the snow figure swapped its scarf" },
      { id: "pine-bauble", x: 66, y: 420, r: 30, label: "a pine bauble disappeared" },
      { id: "fence-post", x: 478, y: 448, r: 34, label: "a fence post grew a cap" },
    ],
  },
  {
    id: "reef",
    name: "The Coral Post Office",
    subtitle: "Letters arrive by turtle, eventually",
    seconds: 210,
    accent: "#6fd3d8",
    diffs: [
      { id: "jelly-spot", x: 108, y: 96, r: 34, label: "the jellyfish lost a spot" },
      { id: "fish-stripe", x: 300, y: 132, r: 34, label: "the lead fish lost a stripe" },
      { id: "bubble-ring", x: 470, y: 84, r: 30, label: "a bubble ring appeared" },
      { id: "turtle-letter", x: 420, y: 238, r: 38, label: "the turtle's letter changed seal" },
      { id: "seahorse-curl", x: 150, y: 252, r: 32, label: "the seahorse uncurled its tail" },
      { id: "chest-gem", x: 520, y: 408, r: 36, label: "a gem in the chest changed colour" },
      { id: "starfish-arm", x: 92, y: 452, r: 34, label: "the starfish hid an arm" },
      { id: "shell-pearl", x: 252, y: 462, r: 34, label: "the shell is holding a pearl now" },
      { id: "weed-flower", x: 356, y: 420, r: 32, label: "seaweed bloomed overnight" },
      { id: "anchor-rope", x: 196, y: 356, r: 36, label: "the anchor rope lost its knot" },
      { id: "crab-claw", x: 452, y: 470, r: 34, label: "the crab raised the other claw" },
    ],
  },
];

export function diffById(scene, id) {
  return scene.diffs.find((d) => d.id === id) || null;
}
