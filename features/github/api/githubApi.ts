



import { GithubProfile, GithubRepository } from "../types/github.types";

// Get GitHub Profile
export async function getGithubProfile(): Promise<GithubProfile> {
  const res = await fetch("/api/github/profile");

  if (!res.ok) {
    throw new Error("Failed to fetch GitHub profile");
  }

  return res.json();
}

// Get GitHub Repositories
export async function getGithubRepositories(): Promise<GithubRepository[]> {
  const res = await fetch("/api/github/repositories");

  if (!res.ok) {
    throw new Error("Failed to fetch GitHub repositories");
  }

  return res.json();
}

