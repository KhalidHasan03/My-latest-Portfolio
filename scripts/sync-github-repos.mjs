import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const config = JSON.parse(
  readFileSync(resolve(root, "src/data/github-sync.config.json"), "utf8")
);

const headers = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "User-Agent": "portfolio-repo-sync",
};
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function get(url, accept = headers.Accept) {
  const response = await fetch(url, {
    headers: { ...headers, Accept: accept },
  });
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText} (${url})`);
  }
  return response;
}

async function fetchAllRepos(username) {
  const repos = [];
  let url = `https://api.github.com/users/${username}/repos?per_page=100&type=owner&sort=updated`;
  while (url) {
    const response = await get(url);
    const page = await response.json();
    repos.push(...page);
    const link = response.headers.get("link") ?? "";
    const next = link.match(/<([^>]+)>;\s*rel="next"/);
    url = next ? next[1] : null;
  }
  return repos;
}

function extractCuratedRepos() {
  const source = readFileSync(resolve(root, "src/data/projects.ts"), "utf8");
  const pattern = new RegExp(`github\\.com/${config.username}/([A-Za-z0-9_.-]+)`, "g");
  return new Set([...source.matchAll(pattern)].map((m) => m[1]));
}

function sanitize(text) {
  return text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[!\[[^\]]*\]\([^)]*\)\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`~|]/g, " ")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function isDefaultLaravelReadme(text) {
  return (
    /## About Laravel/i.test(text) &&
    /Laravel is a web application framework/i.test(text)
  );
}

function summarizeReadme(text, maxChars) {
  const paragraphs = text
    .replace(/^---[\s\S]*?---/, "")
    .split(/\n\s*\n/)
    .map((p) => sanitize(p))
    .filter((p) => p.length >= 40 && !/^badges?$/i.test(p));
  const summary = paragraphs.find((p) => p.length >= 40) ?? "";
  if (summary.length <= maxChars) return summary;
  const cut = summary.slice(0, maxChars);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

async function fetchSummary(repo) {
  try {
    const response = await get(
      `https://api.github.com/repos/${config.username}/${repo.name}/readme`,
      "application/vnd.github.raw+json"
    );
    const text = await response.text();
    if (isDefaultLaravelReadme(text)) return null;
    return summarizeReadme(text, config.maxSummaryChars);
  } catch (error) {
    console.warn(`  ! README skipped for ${repo.name}: ${error.message}`);
    return null;
  }
}

async function main() {
  const curated = extractCuratedRepos();
  const denylist = new Set(config.denylist);
  const allRepos = await fetchAllRepos(config.username);
  console.log(`Fetched ${allRepos.length} repositories for ${config.username}`);

  const eligible = allRepos.filter(
    (repo) =>
      !repo.private &&
      !repo.fork &&
      !repo.archived &&
      !repo.disabled &&
      repo.visibility === "public" &&
      repo.name !== config.username &&
      !denylist.has(repo.name) &&
      !curated.has(repo.name)
  );

  let readmeFetches = 0;
  const output = [];
  for (const repo of eligible) {
    let summary = null;
    if (readmeFetches < config.maxReadmeFetches) {
      summary = await fetchSummary(repo);
      readmeFetches += 1;
    }
    const description = sanitize(repo.description ?? "");
    if (!description && !summary) continue;

    output.push({
      name: repo.name,
      slug: repo.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      description: description || summary,
      summary: summary || description || null,
      language: repo.language ?? null,
      topics: repo.topics ?? [],
      url: repo.html_url,
      homepage: repo.homepage || null,
      status: config.statusOverrides[repo.name] ?? null,
      stars: repo.stargazers_count ?? 0,
      size: repo.size ?? 0,
      pushedAt: repo.pushed_at,
      createdAt: repo.created_at,
      license: repo.license?.spdx_id ?? null,
    });
  }

  output.sort((a, b) => b.pushedAt.localeCompare(a.pushedAt));
  const payload = {
    source: `https://api.github.com/users/${config.username}/repos`,
    repos: output,
  };
  const target = resolve(root, config.outputPath);
  writeFileSync(target, `${JSON.stringify(payload, null, 2)}\n`, "utf8");
  console.log(
    `Wrote ${output.length} eligible repositories to ${config.outputPath} (${readmeFetches} README checks)`
  );
}

main().catch((error) => {
  console.error(`Sync failed: ${error.message}`);
  process.exit(1);
});
