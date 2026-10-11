import { useQuery } from "@tanstack/react-query";
import { getGithubRepositories } from "../api/githubApi";

export function useGithubRepositories() {
  return useQuery({
    queryKey: ["github", "repositories"],
    queryFn: getGithubRepositories,
  });
}