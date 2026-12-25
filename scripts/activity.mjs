// Draws media/activity.svg from live GitHub contribution counts (last 12 months, public).
// Run by .github/workflows/activity.yml. Locally: GITHUB_TOKEN=$(gh auth token) node scripts/activity.mjs
// Text is drawn as outlines (glyphs.json: Fraunces and Manrope, SIL OFL) because README images cannot load fonts.
import fs from "node:fs";
import path from "node:path";

const LOGIN = process.env.PROFILE_LOGIN || "kresnapandu";
const TOKEN = process.env.GITHUB_TOKEN;
if (!TOKEN) throw new Error("GITHUB_TOKEN is not set");
const since = new Date(Date.now() - 365 * 864e5).toISOString().slice(0, 10);

const query = `query($login:String!,$reviews:String!){
  user(login:$login){contributionsCollection{
    totalCommitContributions totalIssueContributions
    totalPullRequestContributions totalPullRequestReviewContributions}}
  reviewed:search(query:$reviews,type:ISSUE,first:1){issueCount}}`;
const res = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: { authorization: `Bearer ${TOKEN}`, "content-type": "application/json", "user-agent": "profile-activity" },
  body: JSON.stringify({ query, variables: { login: LOGIN, reviews: `is:pr is:public reviewed-by:${LOGIN} updated:>=${since}` } }),
});
const body = await res.json();
if (!res.ok || body.errors || !body.data?.user) throw new Error(`GitHub API ${res.status}: ${JSON.stringify(body.errors || body)}`);
const c = body.data.user.contributionsCollection;

// [label, count, axis x, axis y]
const D = [
  // The profile page counts reviews that this API field misses, so take the larger number.
  ["Code review", Math.max(c.totalPullRequestReviewContributions, body.data.reviewed.issueCount), 0, -1],
  ["Issues", c.totalIssueContributions, 1, 0],
  ["Pull requests", c.totalPullRequestContributions, 0, 1],
  ["Commits", c.totalCommitContributions, -1, 0],
];
const total = D.reduce((s, d) => s + d[1], 0), max = Math.max(1, ...D.map((d) => d[1]));
const n = (v) => v.toLocaleString("en-US");

const G = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, "glyphs.json"), "utf8"));
const width = (s, font, size) => [...s].reduce((w, ch) => w + G[font][ch][0], 0) * size / 1000;
function text(s, x, y, font, size, fill, align = 0) { // align: 0 left, .5 centre, 1 right
  let at = 0;
  const glyphs = [...s].map((ch) => { const [w, d] = G[font][ch], p = d ? `<path transform="translate(${at})" d="${d}"/>` : ""; at += w; return p; }).join("");
  return `<g fill="${fill}" transform="translate(${(x - width(s, font, size) * align).toFixed(1)} ${y}) scale(${size / 1000})">${glyphs}</g>`;
}

const INK = "#eef6e8", MUTED = "#a3b39c", GREEN = "#9be37a", cx = 850, cy = 215, R = 126;
const poly = (r, attrs) => `<polygon points="${D.map((d) => `${(cx + d[2] * r(d)).toFixed(1)},${(cy + d[3] * r(d)).toFixed(1)}`).join(" ")}" ${attrs}/>`;
const list = [...D].sort((a, b) => b[1] - a[1]);
let o = `<defs><radialGradient id="g"><stop offset="0" stop-color="#3f8a35" stop-opacity=".45"/><stop offset="1" stop-color="#3f8a35" stop-opacity="0"/></radialGradient></defs>`
  + `<rect width="1200" height="430" fill="#0c120e"/><ellipse cx="${cx}" cy="${cy}" rx="430" ry="330" fill="url(#g)"/>`;
o += text(n(total), 60, 142, "serif", 96, GREEN) + text("contributions", 60 + width(n(total), "serif", 96) + 16, 142, "serif", 40, INK);
o += text("Public activity, last 12 months", 64, 182, "text", 21, MUTED);
const numRight = 64 + Math.max(...D.map((d) => width(n(d[1]), "bold", 25)));
list.forEach((d, i) => {
  const y = 240 + i * 42;
  o += text(n(d[1]), numRight, y, "bold", 25, GREEN, 1) + text(d[0], numRight + 20, y, "bold", 21, INK)
    + text(`${total ? Math.round(d[1] / total * 100) : 0}%`, numRight + 260, y, "text", 21, MUTED, 1);
});
for (const k of [.25, .5, .75, 1]) o += poly(() => R * k, `fill="none" stroke="#d6f0c8" stroke-opacity="${k === 1 ? .4 : .2}" stroke-width="1.5"`);
for (const d of D) o += `<line x1="${cx}" y1="${cy}" x2="${cx + d[2] * R}" y2="${cy + d[3] * R}" stroke="#d6f0c8" stroke-opacity=".3" stroke-width="1.5"/>`;
o += poly((d) => d[1] / max * R, `fill="${GREEN}" fill-opacity=".35" stroke="${GREEN}" stroke-width="3.5" stroke-linejoin="round"`);
for (const d of D) {
  const r = d[1] / max * R;
  const [x, y, align] = d[2] ? [cx + d[2] * (R + 24), cy - 4, d[2] < 0 ? 1 : 0] : [cx, d[3] < 0 ? cy - R - 38 : cy + R + 32, .5];
  o += `<circle cx="${(cx + d[2] * r).toFixed(1)}" cy="${(cy + d[3] * r).toFixed(1)}" r="7" fill="${INK}" stroke="${GREEN}" stroke-width="4"/>`
    + text(n(d[1]), x, y, "bold", 25, INK, align) + text(d[0], x, y + 26, "text", 21, MUTED, align);
}
const label = `${n(total)} public contributions in the last 12 months: ${list.map((d) => `${n(d[1])} ${d[0].toLowerCase()}`).join(", ")}`;
fs.writeFileSync(path.join(import.meta.dirname, "../media/activity.svg"),
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="430" viewBox="0 0 1200 430" role="img" aria-label="${label}"><title>${label}</title>${o}</svg>\n`);
console.log(label);
