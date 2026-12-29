const fs = require("fs");
const cal = JSON.parse(fs.readFileSync("graph.json", "utf8")).data.viewer
  .contributionsCollection.contributionCalendar;
const weeks = cal.weeks;
const max = Math.max(...weeks.flatMap((w) => w.contributionDays.map((d) => d.contributionCount)));
const lv = (n) => (n === 0 ? 0 : n <= max * 0.15 ? 1 : n <= max * 0.4 ? 2 : n <= max * 0.7 ? 3 : 4);
const COL = ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"];
const S = 13, G = 3, OX = 44, OY = 44, W = 1000, H = 178;

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
let months = "", prev = -2;
weeks.forEach((w, i) => {
  const m = new Date(w.contributionDays[0].date).getMonth();
  if (m !== prev && i < weeks.length - 1) {
    months += `<text x="${OX + i * (S + G)}" y="30" font-size="11" fill="#7d8590">${MON[m]}</text>`;
    prev = m;
  }
});
let cells = "";
weeks.forEach((w, i) =>
  w.contributionDays.forEach((d, j) => {
    if (!d.date) return;
    const c = lv(d.contributionCount);
    const x = OX + i * (S + G), y = OY + j * (S + G);
    const delay = (i * 0.012 + j * 0.02).toFixed(3);
    cells +=
      c === 0
        ? `<rect x="${x}" y="${y}" width="${S}" height="${S}" rx="2.5" fill="${COL[0]}" stroke="#21262d" stroke-width="0.5"/>`
        : `<g opacity="0"><animate attributeName="opacity" values="0;1" dur="0.45s" begin="${delay}s" fill="freeze"/><rect x="${x}" y="${y}" width="${S}" height="${S}" rx="2.5" fill="${COL[c]}">${c >= 3 ? `<animate attributeName="opacity" values="1;0.62;1" dur="2.4s" begin="1.5s" repeatCount="indefinite"/>` : ""}</rect></g>`;
  })
);
const days = ["", "Mon", "", "Wed", "", "Fri", ""];
let wd = days
  .map((t, j) => (t ? `<text x="6" y="${OY + j * (S + G) + 10}" font-size="10" fill="#7d8590">${t}</text>` : ""))
  .join("");
let legend = COL.map(
  (c, i) => `<rect x="${OX + 52 * (i + 1) + 380}" y="${H - 22}" width="10" height="10" rx="2" fill="${c}" stroke="#30363d" stroke-width="0.5"/>`
).join("");

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">
  <defs>
    <linearGradient id="scan" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#58a6ff" stop-opacity="0"/>
      <stop offset="50%" stop-color="#58a6ff" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#58a6ff" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="clip"><rect x="${OX - 4}" y="${OY - 4}" width="${weeks.length * (S + G)}" height="${7 * (S + G)}"/></clipPath>
  </defs>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="12" fill="#0d1117" stroke="#30363d"/>
  <text x="${OX}" y="18" font-size="12" fill="#e6edf3" font-weight="600">${cal.totalContributions} contributions in the last 12 months</text>
  <text x="${W - 28}" y="18" font-size="11" fill="#7d8590" text-anchor="end">rendered from the GitHub contribution calendar, 29 Dec 2026</text>
  ${months}
  ${wd}
  ${cells}
  <g clip-path="url(#clip)"><rect x="${OX - 60}" y="${OY - 4}" width="60" height="${7 * (S + G)}" fill="url(#scan)">
    <animate attributeName="x" values="${OX - 60};${OX + weeks.length * (S + G)}" dur="9s" begin="1s" repeatCount="indefinite"/>
  </rect></g>
  <text x="${OX}" y="${H - 13}" font-size="11" fill="#7d8590">less</text>
  ${legend}
  <text x="${OX + 425}" y="${H - 13}" font-size="11" fill="#7d8590">more</text>
  <text x="${W - 28}" y="${H - 13}" font-size="11" fill="#7d8590" text-anchor="end">peak day: ${max}</text>
</svg>
`;
fs.writeFileSync("assets/graph.svg", svg);
console.log("cells:", weeks.reduce((a, w) => a + w.contributionDays.length, 0), "bytes:", svg.length);
