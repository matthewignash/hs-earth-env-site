/* Five plate settings for the generic plate model. Plate A starts on the left. `a` and `b` are the
   directions Plate A and Plate B move: x is left to right, z is toward the viewer. `single` means
   the two blocks are parts of one plate. No real plates, places or events are named here. */
export const settings = [
  { id: "convergent", label: "Convergent", mark: "trench", a: [1, 0, 0], b: [-1, 0, 0],
    say: "Plate A and Plate B move toward each other. Plate B is denser, so it sinks beneath Plate A. This is subduction. The sea floor bends down into a trench.",
    source: "Energy: the two plates lock together and stress builds, then the fault slips. Magma: water from the sinking plate helps the mantle above it melt.",
    hazards: "Very large earthquakes, tsunamis and explosive volcanoes." },
  { id: "divergent", label: "Divergent", mark: "mid-ocean ridge", a: [-1, 0, 0], b: [1, 0, 0],
    say: "Plate A and Plate B move apart. Hot mantle rock rises into the gap and makes new crust. Under the ocean this builds a mid-ocean ridge.",
    source: "Magma: mantle rock melts as it rises, because the pressure on it drops.",
    hazards: "Small, shallow earthquakes and eruptions of runny lava." },
  { id: "transform", label: "Transform", mark: "fault", a: [0, 0, 1], b: [0, 0, -1],
    say: "Plate A and Plate B slide past each other along a fault. No crust is made and no crust is destroyed.",
    source: "Energy: friction locks the fault and stress builds, then the fault slips suddenly. There is no magma.",
    hazards: "Shallow earthquakes that can be strong. No volcanoes." },
  { id: "hotspot", label: "Hotspot", mark: "hotspot", single: true, a: [1, 0, 0], b: [1, 0, 0],
    say: "This is far from any plate boundary. One plate moves over a column of hot rock that stays in the same place. A new volcano grows above the column and the old volcano is carried away.",
    source: "Magma: hot rock rises from deep in the mantle and melts near the top.",
    hazards: "Lava flows and volcanic gas." },
  { id: "intraplate", label: "Inside a plate", mark: "fault", single: true, a: [0, 0, 0], b: [0, 0, 0],
    say: "This is inside one plate, far from the boundary. Forces from the distant boundary still push on the plate. An old fault inside the plate can slip.",
    source: "Energy: stress builds slowly on the old fault, then the fault slips. There is no magma.",
    hazards: "Earthquakes that are rare but can do great damage, because buildings are often not built for them." }
];
