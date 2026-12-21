import "server-only";
import { z } from "zod";

const githubToken = z.string().trim().min(1).regex(/^\S+$/);

export function getGitHubToken(): string | undefined {
  return githubToken.safeParse(process.env.GITHUB_PAT).data;
}
