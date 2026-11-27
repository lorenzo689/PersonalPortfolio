import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const outputPath = resolve("src/data/githubActivity.json");
const username = "lorenzo689";

const parts = Object.fromEntries(
  new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Berlin",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .formatToParts(new Date())
    .filter(({ type }) => type !== "literal")
    .map(({ type, value }) => [type, Number(value)]),
);

const toDate = new Date(Date.UTC(parts.year, parts.month - 1, parts.day));
const fromDate = new Date(Date.UTC(parts.year - 1, parts.month - 1, parts.day + 1));
const formatDate = (date) => date.toISOString().slice(0, 10);
const from = formatDate(fromDate);
const to = formatDate(toDate);
const source = `https://github.com/users/${username}/contributions`;

function attribute(markup, name) {
  return markup.match(new RegExp(`\\b${name}="([^"]+)"`))?.[1];
}

function parseContributions(html) {
  const tooltips = new Map();
  for (const match of html.matchAll(/<tool-tip\b([^>]*)>([\s\S]*?)<\/tool-tip>/g)) {
    const id = attribute(match[1], "for");
    if (id) tooltips.set(id, match[2].replace(/<[^>]*>/g, "").trim());
  }

  const days = [];
  for (const match of html.matchAll(/<td\b[^>]*\bdata-date="\d{4}-\d{2}-\d{2}"[^>]*>/g)) {
    const markup = match[0];
    const date = attribute(markup, "data-date");
    if (!date || date < from || date > to) continue;

    const level = Number(attribute(markup, "data-level"));
    const tooltip = tooltips.get(attribute(markup, "id"));
    const countMatch = tooltip?.match(/(\d[\d,]*) contributions?\b/i);
    const count = tooltip?.startsWith("No contributions")
      ? 0
      : countMatch
        ? Number(countMatch[1].replaceAll(",", ""))
        : NaN;

    if (!Number.isInteger(count) || !Number.isInteger(level) || level < 0 || level > 4) {
      throw new Error(`Could not verify GitHub contribution data for ${date}`);
    }
    days.push({ date, count, level });
  }

  days.sort((a, b) => a.date.localeCompare(b.date));
  const expectedDays = Math.round((toDate - fromDate) / 86_400_000) + 1;
  if (days.length !== expectedDays || new Set(days.map(({ date }) => date)).size !== days.length) {
    throw new Error(`Expected ${expectedDays} distinct contribution days, found ${days.length}`);
  }

  return {
    available: true,
    username,
    source,
    from,
    to,
    fetchedAt: new Date().toISOString(),
    total: days.reduce((sum, day) => sum + day.count, 0),
    days,
  };
}

try {
  const response = await fetch(source, {
    headers: { "User-Agent": "PersonalPortfolio/1.0", Accept: "text/html" },
    signal: AbortSignal.timeout(8_000),
  });
  if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}`);
  const snapshot = parseContributions(await response.text());
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
  console.log(`GitHub activity: ${snapshot.total} verified contributions across ${snapshot.days.length} days.`);
} catch (error) {
  try {
    const cached = JSON.parse(await readFile(outputPath, "utf8"));
    if (cached.available && cached.days?.length) {
      console.warn(`GitHub activity refresh failed; using the last verified snapshot. ${error.message}`);
      process.exit(0);
    }
  } catch {
    // No verified snapshot is available yet.
  }

  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(
    outputPath,
    `${JSON.stringify({ available: false, username, source, from, to, fetchedAt: null, total: null, days: [] }, null, 2)}\n`,
    "utf8",
  );
  console.warn(`GitHub activity unavailable; the section will show its fallback. ${error.message}`);
}
