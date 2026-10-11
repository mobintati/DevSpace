
import { useQuery } from "@tanstack/react-query";
import { getGithubProfile } from "../api/githubApi";


export function useGithubProfile() {
  return useQuery({
    queryKey: ["github", "profile"],
    queryFn: getGithubProfile,
  });
}