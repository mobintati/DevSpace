

import type { Project } from "../types";

export const getProjects = async (): Promise<Project[]> => {
  const response = await fetch("/api/github/repositories");

  if (!response.ok) {
    throw new Error("Failed to fetch projects");
  }

  return response.json();
};
