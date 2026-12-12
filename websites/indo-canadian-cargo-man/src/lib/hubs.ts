import type { CountryId } from "./pricing";
// Equirectangular projection onto the 1200×560 route map (lat 84°N to 60°S), per design.md §3.
export const project = (lon: number, lat: number) => ({ x: ((lon + 180) / 360) * 1200, y: ((84 - lat) / 144) * 560 });
const hub = (code: string, city: string, lon: number, lat: number) => ({ code, city, ...project(lon, lat) });
// Codes are the main airports, used as shipping-label style route codes.
export const HUBS: Record<CountryId, { code: string; city: string; x: number; y: number }[]> = {
  canada: [hub("YYZ", "Toronto", -79.4, 43.7), hub("YVR", "Vancouver", -123.1, 49.3)],
  usa: [hub("JFK", "New York", -74.0, 40.7)],
  india: [hub("DEL", "Delhi", 77.2, 28.6), hub("BOM", "Mumbai", 72.9, 19.1)],
  dubai: [hub("DXB", "Dubai", 55.3, 25.2)],
};
export const primaryHub = (c: CountryId) => HUBS[c][0];
export const routeCode = (o: CountryId, d: CountryId) => `${primaryHub(o).code} → ${primaryHub(d).code}`;
export function arcPath(a: { x: number; y: number }, b: { x: number; y: number }) {
  const mx = (a.x + b.x) / 2;
  const lift = Math.min(170, Math.abs(b.x - a.x) * 0.3 + 25);
  const my = Math.max(12, (a.y + b.y) / 2 - lift);
  return `M${a.x.toFixed(1)},${a.y.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${b.x.toFixed(1)},${b.y.toFixed(1)}`;
}

// Very simplified continent outlines (lon, lat). Used only to decide where land dots go; never drawn.
const LAND: [number, number][][] = [
  [[-168,66],[-140,70],[-95,72],[-80,73],[-62,60],[-55,50],[-66,44],[-76,35],[-81,25],[-97,26],[-97,19],[-87,15],[-78,8],[-83,9],[-105,20],[-115,30],[-124,40],[-125,49],[-135,58],[-150,60],[-165,60]],
  [[-55,60],[-20,70],[-22,82],[-60,82],[-73,77]],
  [[-78,8],[-60,10],[-35,-5],[-40,-22],[-55,-35],[-68,-55],[-75,-50],[-72,-20],[-81,-5]],
  [[-10,36],[-9,44],[-2,48],[5,54],[8,58],[5,62],[15,70],[30,71],[40,66],[40,45],[28,41],[20,40],[15,38],[5,43],[0,39]],
  [[-6,50],[2,51],[-2,57],[-5,58],[-6,55]],
  [[-17,21],[-10,30],[-5,36],[10,37],[32,31],[43,12],[51,12],[40,-3],[40,-15],[33,-27],[20,-35],[15,-25],[12,-5],[8,4],[-8,5],[-17,14]],
  [[35,30],[48,30],[56,26],[59,22],[52,16],[44,12],[38,20]],
  [[28,41],[36,37],[48,30],[56,27],[62,25],[67,24],[72,21],[77,8],[80,15],[88,22],[92,21],[98,16],[100,13],[105,9],[109,12],[108,21],[117,24],[122,31],[121,40],[127,38],[130,43],[140,48],[143,52],[156,58],[163,62],[180,66],[180,72],[140,74],[110,77],[80,74],[60,70],[45,67],[40,66],[40,45]],
  [[95,5],[105,-6],[120,-9],[140,-8],[130,0],[118,5],[105,2]],
  [[114,-22],[122,-18],[131,-12],[142,-11],[146,-19],[153,-26],[150,-37],[140,-38],[131,-32],[115,-34]],
  [[130,31],[141,36],[142,44],[136,36]],
];
function inside(lon: number, lat: number, poly: [number, number][]) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}
/** One SVG path of 3×3 squares on a 14px grid wherever there is land. Computed at build time. */
export function landDots(step = 14, size = 3): string {
  let d = "";
  for (let y = step / 2; y < 560; y += step) for (let x = step / 2; x < 1200; x += step) {
    const lon = (x / 1200) * 360 - 180, lat = 84 - (y / 560) * 144;
    if (LAND.some((p) => inside(lon, lat, p))) d += `M${x} ${y}h${size}v${size}h-${size}z`;
  }
  return d;
}
