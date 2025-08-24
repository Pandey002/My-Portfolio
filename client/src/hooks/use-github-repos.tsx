import { useQuery } from "@tanstack/react-query";
import type { GitHubRepo, GitHubUser } from "@shared/schema";

export function useGitHubRepos(username: string) {
  return useQuery<GitHubRepo[]>({
    queryKey: ["/api/github/repos", username],
    enabled: !!username,
  });
}

export function useGitHubUser(username: string) {
  return useQuery<GitHubUser>({
    queryKey: ["/api/github/user", username],
    enabled: !!username,
  });
}
