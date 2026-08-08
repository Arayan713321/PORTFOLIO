export type GithubRepo = {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  url: string;
  pushedAt: string;
};

export type GithubSnapshot = {
  handle: string;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  totalStars: number;
  languages: { name: string; count: number }[];
  repos: GithubRepo[];
  fetchedAt: string;
} | null;

const HANDLE = "Arayan713321";

export async function fetchGithubSnapshot(): Promise<GithubSnapshot> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "arayan-portfolio",
  };
  const token = process.env["GITHUB_TOKEN"];
  if (token) headers["Authorization"] = `Bearer ${token}`;

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${HANDLE}`, { headers }),
      fetch(`https://api.github.com/users/${HANDLE}/repos?per_page=100&sort=pushed`, { headers }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      console.error(`GitHub fetch failed: user ${userRes.status}, repos ${reposRes.status}`);
      return null;
    }

    const user = (await userRes.json()) as { public_repos: number; followers: number };
    const raw = (await reposRes.json()) as Array<{
      name: string;
      description: string | null;
      language: string | null;
      stargazers_count: number;
      html_url: string;
      pushed_at: string;
      fork: boolean;
    }>;

    const repos = raw.filter((r) => !r.fork);
    const languageCount = new Map<string, number>();
    for (const r of repos) {
      if (r.language) languageCount.set(r.language, (languageCount.get(r.language) ?? 0) + 1);
    }

    return {
      handle: HANDLE,
      profileUrl: `https://github.com/${HANDLE}`,
      publicRepos: user.public_repos,
      followers: user.followers,
      totalStars: repos.reduce((sum, r) => sum + r.stargazers_count, 0),
      languages: [...languageCount.entries()]
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 6),
      repos: repos.slice(0, 6).map((r) => ({
        name: r.name,
        description: r.description,
        language: r.language,
        stars: r.stargazers_count,
        url: r.html_url,
        pushedAt: r.pushed_at,
      })),
      fetchedAt: new Date().toISOString(),
    };
  } catch (error) {
    console.error("GitHub fetch error", error);
    return null;
  }
}