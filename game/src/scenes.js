// Twin Tales — scene definitions. Every picture is drawn from code:
// a themed backdrop plus a field of small objects. A level's differences
// mutate a handful of those objects on the right-hand picture.
export const LEVELS = [
  { name: "Sunrise Garden", place: "Chapter 1 · The Garden Gate", sky: ["#ffe3a3", "#ffb37b"], far: "#e8876b", ground: "#5da85f", ground2: "#47854c", kind: "flower", diffs: 5, time: 150, hero: "tree" },
  { name: "Harbor Morning", place: "Chapter 2 · Gull Harbor", sky: ["#bfe8ff", "#7fc4e8"], far: "#5b93b8", ground: "#2e7fa8", ground2: "#256a8c", kind: "boat", diffs: 5, time: 150, hero: "lighthouse" },
  { name: "Bakery Lane", place: "Chapter 3 · Crumb Street", sky: ["#fff1d6", "#ffd9a0"], far: "#d99a6c", ground: "#b07a52", ground2: "#96633f", kind: "cake", diffs: 6, time: 160, hero: "shop" },
  { name: "Pinewood Camp", place: "Chapter 4 · Ember Pines", sky: ["#cdeac0", "#8fce9b"], far: "#4e7d5a", ground: "#3c6b47", ground2: "#2f5739", kind: "mushroom", diffs: 6, time: 160, hero: "tent" },
  { name: "Starlight Fair", place: "Chapter 5 · Lantern Fair", sky: ["#2b2a5e", "#574b90"], far: "#3d3670", ground: "#463d7d", ground2: "#372f63", kind: "lantern", diffs: 7, time: 170, hero: "wheel" },
  { name: "Coral Cove", place: "Chapter 6 · The Shallows", sky: ["#a8ecff", "#5fc9d8"], far: "#3d9db5", ground: "#f2d492", ground2: "#e3bd72", kind: "shell", diffs: 7, time: 170, hero: "palm" },
  { name: "Autumn Library", place: "Chapter 7 · Maple Stacks", sky: ["#ffe0b8", "#f2a65a"], far: "#b96a44", ground: "#8a5a3b", ground2: "#74492e", kind: "book", diffs: 8, time: 180, hero: "house" },
  { name: "Snowy Village", place: "Chapter 8 · Frost Hollow", sky: ["#dceeff", "#a9c8e8"], far: "#7d9cc4", ground: "#eef6ff", ground2: "#d7e6f5", kind: "snowman", diffs: 8, time: 180, hero: "house" },
  { name: "Desert Oasis", place: "Chapter 9 · Mirage Wells", sky: ["#ffe9b0", "#ffb35c"], far: "#e08e4a", ground: "#f0c475", ground2: "#dda657", kind: "cactus", diffs: 8, time: 180, hero: "palm" },
  { name: "Clockwork City", place: "Chapter 10 · Brass District", sky: ["#d8d3f0", "#9d94c8"], far: "#6b639b", ground: "#57507e", ground2: "#463f68", kind: "gear", diffs: 9, time: 190, hero: "tower" },
  { name: "Moonlit Observatory", place: "Chapter 11 · Comet Hill", sky: ["#141b3d", "#2c3a6e"], far: "#232c52", ground: "#2a3358", ground2: "#202747", kind: "star", diffs: 9, time: 190, hero: "telescope" },
  { name: "Rainbow Falls", place: "Chapter 12 · The Last Picture", sky: ["#c8f2ff", "#8fd8f2"], far: "#6db3c9", ground: "#5fae7d", ground2: "#4c9266", kind: "butterfly", diffs: 10, time: 210, hero: "falls" },
];

export const PALETTES = [
  ["#e74c3c", "#f39c12", "#f1c40f", "#9b59b6", "#e84393"],
  ["#ffffff", "#e74c3c", "#2980b9", "#f39c12", "#16a085"],
  ["#e84393", "#fdcb6e", "#e17055", "#a29bfe", "#00b894"],
  ["#e74c3c", "#f5f6fa", "#e67e22", "#c0392b", "#f1c40f"],
  ["#fdcb6e", "#e84393", "#00cec9", "#a29bfe", "#fab1a0"],
  ["#fd79a8", "#fdcb6e", "#00b894", "#e17055", "#74b9ff"],
  ["#c0392b", "#2980b9", "#27ae60", "#8e44ad", "#d35400"],
  ["#e74c3c", "#3498db", "#f39c12", "#9b59b6", "#1abc9c"],
  ["#27ae60", "#e67e22", "#f1c40f", "#16a085", "#e74c3c"],
  ["#f39c12", "#bdc3c7", "#e67e22", "#95a5a6", "#f1c40f"],
  ["#f1c40f", "#ffffff", "#74b9ff", "#a29bfe", "#fd79a8"],
  ["#e84393", "#00cec9", "#fdcb6e", "#6c5ce7", "#00b894"],
];

// Deterministic RNG so both pictures share the exact same layout.
export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Build the object field for a level: rows of small themed objects.
export function buildField(levelIndex, seed) {
  const rand = rng(seed * 7919 + levelIndex * 104729 + 13);
  const items = [];
  const rows = [0.58, 0.68, 0.78, 0.88];
  rows.forEach((ry, row) => {
    const count = 6 + row;
    for (let i = 0; i < count; i++) {
      items.push({
        x: 0.06 + (0.88 * (i + 0.5)) / count + (rand() - 0.5) * 0.03,
        y: ry + (rand() - 0.5) * 0.03,
        s: 0.55 + row * 0.22 + rand() * 0.15,
        c: Math.floor(rand() * 5),
        flip: rand() > 0.5,
        row,
      });
    }
  });
  // Sky objects: birds / stars / clouds depending on theme darkness.
  const sky = [];
  for (let i = 0; i < 9; i++) {
    sky.push({ x: 0.05 + rand() * 0.9, y: 0.06 + rand() * 0.3, s: 0.6 + rand() * 0.8, c: Math.floor(rand() * 5) });
  }
  return { items, sky };
}

// Choose which objects differ, and how. Types cycle for variety.
export function buildDifferences(level, field, seed) {
  const rand = rng(seed * 31 + 7);
  const types = ["color", "gone", "grow", "swap", "color", "gone", "shrink", "swap", "color", "grow"];
  const pool = field.items.map((_, i) => i).filter((i) => field.items[i].row > 0);
  const diffs = [];
  for (let d = 0; d < level.diffs; d++) {
    const pick = pool.splice(Math.floor(rand() * pool.length), 1)[0];
    const item = field.items[pick];
    diffs.push({
      index: pick,
      type: types[d % types.length],
      x: item.x,
      y: item.y,
      r: 0.055 + item.s * 0.02,
      label: labelFor(level.kind, types[d % types.length]),
      found: false,
    });
  }
  return diffs;
}

function labelFor(kind, type) {
  const noun = { flower: "flower", boat: "boat", cake: "pastry", mushroom: "mushroom", lantern: "lantern", shell: "shell", book: "book", snowman: "snow friend", cactus: "cactus", gear: "gear", star: "star charm", butterfly: "butterfly" }[kind] || "object";
  if (type === "gone") return `A ${noun} vanished`;
  if (type === "color") return `A ${noun} changed colour`;
  if (type === "grow") return `A ${noun} grew`;
  if (type === "shrink") return `A ${noun} shrank`;
  return `A ${noun} turned around`;
}
