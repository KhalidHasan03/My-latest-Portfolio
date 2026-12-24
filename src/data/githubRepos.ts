import raw from "./github-repos.json";

export interface GithubRepo {
  name: string;
  slug: string;
  description: string;
  summary: string | null;
  language: string | null;
  topics: string[];
  url: string;
  homepage: string | null;
  status: string | null;
  stars: number;
  size: number;
  pushedAt: string;
  createdAt: string;
  license: string | null;
}

export interface GithubReposPayload {
  source: string;
  repos: GithubRepo[];
}

export const githubRepos: GithubRepo[] = (raw as GithubReposPayload).repos;
