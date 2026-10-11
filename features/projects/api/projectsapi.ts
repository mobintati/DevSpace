
import type { Project } from "../types";

export const getProjects = async (): Promise<Project[]> => {
  const response = await fetch(
    "https://api.github.com/users/octocat/repos?per_page=10"
  );

  if (!response.ok) {
    throw new Error("Failed to fetch projects");
  }

  return response.json();
};