/* The Arctic sea ice loop from Unit 1 Block 2b, as data. sign 1: the two parts move the same way.
   sign -1: they move opposite ways. `say` is what the student reads when that arrow is the current one. */
export const nodes = ["Air temperature", "Sea ice", "Dark open water", "Sunlight absorbed"];

export const arrows = [
  { from: 0, to: 1, verb: "melts", sign: -1, say: "Push air temperature up. Warmer air melts sea ice, so sea ice goes down." },
  { from: 1, to: 2, verb: "uncovers", sign: -1, say: "Less sea ice uncovers the dark water under it, so dark open water goes up." },
  { from: 2, to: 3, verb: "absorbs", sign: 1, say: "Dark water absorbs the sunlight that the ice used to reflect, so sunlight absorbed goes up." },
  { from: 3, to: 0, verb: "warms", sign: 1, say: "The absorbed sunlight warms the air, so air temperature goes up again." }
];

export const result = "I pushed air temperature up, and it came back bigger, because dark open water absorbs the sunlight the ice used to reflect. Sign: +. The loop is positive, so the change grows.";

/* Push the first part up (1) and follow the arrows. Returns the direction each arrow's target moves. */
export function walk(loop) {
  let direction = 1;
  return loop.map(arrow => (direction *= arrow.sign));
}

export const loopSign = loop => walk(loop).at(-1);
