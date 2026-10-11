
import { GithubProfile, GithubRepository } from "../types/github.types";


const GITHUB_USERNAME = "octocat";

export async function getGithubProfile(): Promise<GithubProfile> {
  const res = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch GitHub profile");
  }

  return res.json();
}      

export async function getGithubRepositories(): Promise<GithubRepository[]> {
  const res = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=10`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch GitHub repositories");

  }

  return res.json();
}