/**
 * The covers in every drawn app screen: rooms at night, and never a person.
 * Each is a scene (a curtain, a window, a doorway…) in one of a few lights,
 * drawn at 160×100 and cropped by whatever holds it.
 */
export const SCENES = ["curtain", "window", "doorway", "neon", "lamp", "stairs", "pool", "city"] as const;
export type Scene = (typeof SCENES)[number];

/** dark, mid, light, glow */
const LIGHTS = [
  ["#1a0511", "#7d1040", "#e0326f", "#ffb0c4"],
  ["#0d0720", "#3b1a7a", "#8447e0", "#d9c2ff"],
  ["#190a05", "#7a3010", "#e0702c", "#ffd9a8"],
  ["#04101c", "#12406b", "#3a8fc7", "#c4ecff"],
  ["#160618", "#6a1a6e", "#c93fc0", "#ffc4f5"],
];

let count = 0;

export function cover(scene: Scene, light = 0): string {
  const [d, m, l, g] = LIGHTS[light % LIGHTS.length];
  const id = `c${count++}`;
  const grad = (name: string, a: string, b: string, dir = "x2='0' y2='1'") =>
    `<linearGradient id='${id}${name}' x1='0' y1='0' ${dir}><stop stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient>`;
  const u = (name: string) => `url(#${id}${name})`;
  let defs = grad("w", m, d);
  let s = `<rect width='160' height='100' fill='${u("w")}'/>`;

  if (scene === "curtain") {
    defs += grad("f", l, d, "x2='1' y2='0'");
    s += Array.from({ length: 9 }, (_, i) => {
      const x = i * 19 - 6;
      const sway = i % 2 ? 5 : -3;
      return `<path d='M${x} 0C${x + sway} 34 ${x - sway} 66 ${x + 3} 100H${x + 21}C${x + 15 - sway} 66 ${x + 20 + sway} 34 ${x + 19} 0Z' fill='${u("f")}' opacity='${0.55 + (i % 3) * 0.2}'/>`;
    }).join("");
    s += `<path d='M0 88Q80 98 160 88V100H0Z' fill='${d}' opacity='.75'/>`;
  } else if (scene === "window") {
    defs += grad("g", g, l);
    s += `<path d='M52 12H122V70H52Z' fill='${u("g")}'/><path d='M85 12h4v58h-4zM52 38h70v3H52z' fill='${d}'/>
      <path d='M30 0H56C50 30 58 52 46 84H22Z' fill='${m}'/><path d='M118 0H146L152 84H128C116 52 124 30 118 0Z' fill='${m}'/>
      <path d='M46 0h10C50 30 58 52 46 84h-7C48 52 42 30 46 0Z' fill='${d}' opacity='.5'/>
      <path d='M52 84H122L150 100H20Z' fill='${l}' opacity='.35'/>`;
  } else if (scene === "doorway") {
    defs += grad("g", g, l);
    s += `<path d='M88 14H122V84H88Z' fill='${u("g")}'/><path d='M88 84H122L104 100H26Z' fill='${l}' opacity='.45'/>
      <path d='M66 8 88 14V84L66 96Z' fill='${d}'/><circle cx='71' cy='52' r='1.8' fill='${g}'/><path d='M0 84H66V100H0ZM122 84H160V100H112Z' fill='${d}' opacity='.6'/>`;
  } else if (scene === "neon") {
    s += `<path d='M0 78H160V100H0Z' fill='${d}'/>
      <circle cx='80' cy='44' r='27' fill='none' stroke='${l}' stroke-width='9' opacity='.28'/><circle cx='80' cy='44' r='27' fill='none' stroke='${g}' stroke-width='2.6'/>
      <path d='M20 62 54 26M106 62 140 26' stroke='${l}' stroke-width='8' opacity='.25'/><path d='M20 62 54 26M106 62 140 26' stroke='${g}' stroke-width='2.2'/>
      <ellipse cx='80' cy='88' rx='46' ry='4' fill='${l}' opacity='.45'/>`;
  } else if (scene === "lamp") {
    s += `<path d='M98 44 60 100H152L122 44Z' fill='${g}' opacity='.22'/><path d='M100 44 74 0H146L120 44Z' fill='${g}' opacity='.16'/>
      <path d='M99 22H121L130 44H90Z' fill='${g}'/><path d='M108.500 44h3v34h-3z' fill='${d}'/><path d='M84 78H160V100H84Z' fill='${d}'/>
      <path d='M0 70C18 62 48 62 74 72V100H0Z' fill='${m}'/><path d='M0 78C22 70 50 72 74 80V100H0Z' fill='${d}' opacity='.65'/>`;
  } else if (scene === "stairs") {
    s += Array.from({ length: 7 }, (_, i) => `<path d='M${i * 20 + 14} ${88 - i * 13}H160V100H${i * 20 + 14}Z' fill='${i % 2 ? m : d}'/><path d='M${i * 20 + 14} ${88 - i * 13}h20v1.6h-20z' fill='${g}' opacity='.8'/>`).join("");
    s += `<path d='M96 0H160V14Z' fill='${g}' opacity='.35'/>`;
  } else if (scene === "pool") {
    defs += grad("g", l, m);
    s += `<path d='M0 46H160V100H0Z' fill='${u("g")}'/><path d='M0 42H160V47H0Z' fill='${g}' opacity='.85'/>`;
    s += Array.from({ length: 6 }, (_, i) => `<path d='M${(i * 37) % 90} ${56 + i * 8}q14-4 28 0t28 0' stroke='${g}' stroke-width='1.6' fill='none' opacity='.55'/>`).join("");
    s += `<circle cx='124' cy='20' r='9' fill='${g}'/>`;
  } else {
    const tall = [38, 58, 30, 66, 46, 74, 34, 54];
    s += `<circle cx='38' cy='24' r='10' fill='${g}'/>`;
    s += tall.map((h, i) => {
      let b = `<path d='M${i * 20} ${100 - h}h19v${h}h-19z' fill='${i % 2 ? d : m}'/>`;
      for (let r = 0; r < 5; r++) if ((i * 3 + r * 5) % 4 < 2 && 100 - h + 8 + r * 11 < 96) b += `<path d='M${i * 20 + 4 + ((r + i) % 2) * 7} ${100 - h + 7 + r * 11}h4v5h-4z' fill='${g}'/>`;
      return b;
    }).join("");
  }
  return `<svg viewBox='0 0 160 100' preserveAspectRatio='xMidYMid slice' aria-hidden='true'><defs>${defs}</defs>${s}</svg>`;
}

/** Made-up videos, muses and studios. No real ones, here or anywhere on the site. */
export const VIDEOS: { title: string; muse: string; studio: string; time: string; scene: Scene; light: number }[] = [
  { title: "After the last train", muse: "Odile M.", studio: "Low Lamp", time: "34:12", scene: "window", light: 0 },
  { title: "Room nine", muse: "Runa V.", studio: "Velvet Hour", time: "28:40", scene: "doorway", light: 2 },
  { title: "The long curtain", muse: "Sabeth O.", studio: "Velvet Hour", time: "41:05", scene: "curtain", light: 0 },
  { title: "Night swim", muse: "Ilka D.", studio: "Nightjar", time: "22:18", scene: "pool", light: 3 },
  { title: "Closing time", muse: "Odile M.", studio: "Nightjar", time: "37:51", scene: "neon", light: 4 },
  { title: "Leave the lamp on", muse: "Marit K.", studio: "Low Lamp", time: "19:26", scene: "lamp", light: 2 },
  { title: "Eleventh floor", muse: "Runa V.", studio: "Nightjar", time: "45:33", scene: "city", light: 1 },
  { title: "Upstairs, quietly", muse: "Ilka D.", studio: "Velvet Hour", time: "31:09", scene: "stairs", light: 4 },
];
