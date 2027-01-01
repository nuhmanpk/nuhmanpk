// Each foreground story lasts the same number of beats. Everything starts
// and ends at the same desk, so a shuffle doesn't need a crossfade.
export const seconds = 8;
export const slots = 450;
export const stories = {
  pounce: "The cat catches the bug",
  tow: "Roadside assistance",
  fall: "A soft landing",
  net: "Caught before the merge",
  skateboard: "Cat on a skateboard",
  parade: "Make way for ducklings",
  flying: "Lighter than air",
  escape: "The one that got away",
  flat: "The runaway wheel",
  ufo: "Take me to your litter",
  chase: "Butterfly season",
  boxes: "A very large commit",
  sneeze: "Three bugs in a trench coat",
  coffee: "Espresso delivery",
  drone: "Air mail",
  rocket: "Turbo mode",
  portal: "The box is a portal",
  mouse: "A very red dot",
  reverse: "Revert that commit",
  fish: "The catch of the day",
  deploy: "Lift off",
  tumble: "The emergency parachute",
  train: "All aboard the release train",
  chute: "A bug drops in",
  pitstop: "Pit crew",
  bounce: "The trampoline test",
  magnet: "Git pull",
  nap: "Do not disturb",
  delivery: "The morning commute",
  rescue: "A rescue by drone",
};
export const weather = [
  "flock",
  "wind",
  "shoot",
  "clouds",
  "biplane",
  "leaves",
  "rain",
  "balloon",
  "comet",
  "paper",
  "dusk",
  "kite",
] as const;
export const sidelines = [
  "wave",
  "inspect",
  "climb",
  "stretch",
  "yoYo",
  "paint",
  "binoculars",
  "idea",
] as const;
export const moods = ["wink", "heart", "star", "hmm", "smile", "music", "light", "plus"] as const;
export type Story = keyof typeof stories;
export type Slot = {
  story: Story;
  sky: (typeof weather)[number];
  left: (typeof sidelines)[number];
  mood: (typeof moods)[number];
};
export const leads = Object.keys(stories) as Story[];

export function program(seed: number): Slot[] {
  let s = seed >>> 0;
  const pick = <T>(array: readonly T[]) => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return array[Math.floor((s / 4294967296) * array.length)];
  };
  const seen = new Set<string>();
  const reel: Slot[] = [];
  const bag: Story[] = [];
  for (let i = 0; i < slots; i++) {
    if (!bag.length) bag.push(...leads);
    const fresh = bag.filter((id) => !reel.slice(-6).some((e) => e.story === id));
    // Keep the loop seam clear too. On the final pass give the opening
    // stories priority before they would fall into the last six slots.
    const count = slots - i;
    const early = fresh.filter((id) => reel.slice(0, 6).some((e) => e.story === id));
    const story = pick(count <= 12 && early.length ? early : fresh.length ? fresh : bag);
    bag.splice(bag.indexOf(story), 1);
    for (let attempt = 0; ; attempt++) {
      if (attempt > 1000) throw new Error("Unable to schedule a new combination");
      const sky = pick(weather),
        left = story === "fall" || story === "tumble" ? "wave" : pick(sidelines),
        mood = pick(moods);
      const key = [story, sky, left, mood].join("/");
      if (seen.has(key) || reel.at(-1)?.sky === sky || reel.at(-1)?.mood === mood) continue;
      seen.add(key);
      reel.push({ story, sky, left, mood });
      break;
    }
  }
  return reel;
}

// The short tracks play on one eight-second clock. Only their masks use
// the full hour. Runs are coalesced, so each drawing is embedded just once.
export function masks(reel: Slot[]) {
  const selectors: Record<string, (slot: Slot) => boolean> = {};
  for (const id of leads) selectors[id] = (s) => s.story === id;
  for (const sky of weather) selectors[sky] = (s) => s.sky === sky;
  for (const left of sidelines) selectors[left] = (s) => s.left === left;
  for (const mood of moods) selectors[mood] = (s) => s.mood === mood;
  // Hero and cat stay in their home positions when their doubles aren't on stage.
  const takesCat: Story[] = [
    "pounce",
    "skateboard",
    "ufo",
    "chase",
    "portal",
    "mouse",
    "fish",
    "nap",
    "bounce",
    "rescue",
  ];
  selectors.home = (s) => !takesCat.includes(s.story);
  selectors.upright = (s) => s.story !== "fall" && s.story !== "tumble" && s.left !== "climb";
  selectors.catchBug = (s) => ["net", "sneeze", "chute"].includes(s.story);
  selectors.waiting = (s) => !selectors.catchBug(s);
  selectors.falling = (s) => ["fall", "tumble"].includes(s.story);
  selectors.steady = (s) => !selectors.falling(s);
  selectors.hotDrink = (s) => s.story !== "coffee";
  const keys = Object.entries(selectors)
    .map(([name, visible]) => {
      const show: string[] = [],
        hide: string[] = [];
      for (let i = 0; i < reel.length; i++) {
        if (i && visible(reel[i]) === visible(reel[i - 1])) continue;
        (visible(reel[i]) ? show : hide).push(Number(((100 * i) / reel.length).toFixed(6)) + "%");
      }
      const frames = (list: string[], n: number) =>
        list.length ? list.join(",") + "{opacity:" + n + "}" : "";
      return (
        ".cue-" +
        name +
        "{animation-name:show-" +
        name +
        "}@keyframes show-" +
        name +
        "{" +
        frames(show, 1) +
        frames(hide, 0) +
        "100%{opacity:" +
        (visible(reel[0]) ? 1 : 0) +
        "}}"
      );
    })
    .join("\n");
  return (
    ".cue{opacity:0;animation-duration:" +
    seconds * reel.length +
    "s;animation-timing-function:step-end;animation-iteration-count:infinite}\n" +
    keys
  );
}
