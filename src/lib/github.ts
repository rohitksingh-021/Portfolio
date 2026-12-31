export interface GitHubRepoSummary {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  pushedAt: string;
  updatedAt: string;
}

export interface LanguageBreakdown {
  name: string;
  count: number;
  percentage: number;
}

export interface GitHubActivityData {
  username: string;
  name: string;
  profileUrl: string;
  avatarUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
  totalStars: number;
  languages: LanguageBreakdown[];
  recentRepos: GitHubRepoSummary[];
  source: "live" | "fallback";
  fetchedAt: string;
}

const GITHUB_USERNAME = "rohitksingh-021";

// Verified snapshot from api.github.com/users/rohitksingh-021 used strictly as a
// graceful fallback when live GitHub requests are unavailable or rate-limited.
export const FALLBACK_GITHUB_DATA: GitHubActivityData = {
  username: GITHUB_USERNAME,
  name: "Rohit Kumar Singh",
  profileUrl: "https://github.com/rohitksingh-021",
  avatarUrl: "https://avatars.githubusercontent.com/u/190677476?v=4",
  publicRepos: 8,
  followers: 2,
  following: 1,
  totalStars: 7,
  languages: [
    { name: "Python", count: 2, percentage: 50 },
    { name: "TypeScript", count: 1, percentage: 25 },
    { name: "JavaScript", count: 1, percentage: 25 },
  ],
  recentRepos: [
    {
      id: 1364981016,
      name: "scribeshield-bharat",
      description:
        "Offline-first ambient clinical AI for rural Indian healthcare, generating ABDM FHIR R4 bundles and SOAP notes via on-device NPU compute.",
      htmlUrl: "https://github.com/rohitksingh-021/scribeshield-bharat",
      homepage: "https://scribeshield-bharat.streamlit.app/",
      language: "Python",
      stars: 1,
      forks: 0,
      pushedAt: "2026-12-01T19:31:44Z",
      updatedAt: "2026-11-26T00:40:28Z",
    },
    {
      id: 1310268629,
      name: "Grasim",
      description: "Internship project at Grasim industries",
      htmlUrl: "https://github.com/rohitksingh-021/Grasim",
      homepage: null,
      language: "Python",
      stars: 1,
      forks: 0,
      pushedAt: "2026-08-14T18:37:29Z",
      updatedAt: "2026-09-03T18:07:23Z",
    },
    {
      id: 1300637951,
      name: "Blooming-Flower",
      description: "Gesture control blooming flower with wind effect.",
      htmlUrl: "https://github.com/rohitksingh-021/Blooming-Flower",
      homepage: "https://blooming-flower-six.vercel.app",
      language: "JavaScript",
      stars: 1,
      forks: 0,
      pushedAt: "2026-07-14T15:27:04Z",
      updatedAt: "2026-09-03T18:07:17Z",
    },
    {
      id: 1289357692,
      name: "Financial-Twin-AI",
      description: "Your personal Finance Manager in your pocket.",
      htmlUrl: "https://github.com/rohitksingh-021/Financial-Twin-AI",
      homepage: "https://financial-twin-ai-two.vercel.app/",
      language: "TypeScript",
      stars: 1,
      forks: 0,
      pushedAt: "2026-07-06T09:45:03Z",
      updatedAt: "2026-09-03T18:07:08Z",
    },
  ],
  source: "fallback",
  fetchedAt: "2026-12-31T08:59:08Z",
};

interface RawGitHubUser {
  login: string;
  name: string | null;
  html_url: string;
  avatar_url: string;
  public_repos: number;
  followers: number;
  following: number;
}

interface RawGitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  pushed_at: string;
  updated_at: string;
}

function buildLanguageBreakdown(repos: RawGitHubRepo[]): LanguageBreakdown[] {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (!repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }
  const total = Array.from(counts.values()).reduce((sum, n) => sum + n, 0);
  if (total === 0) return [];
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({
      name,
      count,
      percentage: Math.round((count / total) * 100),
    }));
}

export async function fetchGitHubActivity(): Promise<GitHubActivityData> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "rohitksingh-021-portfolio",
  };

  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
        {
          headers,
          next: { revalidate: 3600 },
        },
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return FALLBACK_GITHUB_DATA;
    }

    const user = (await userRes.json()) as RawGitHubUser;
    const repos = (await reposRes.json()) as RawGitHubRepo[];

    if (!Array.isArray(repos)) {
      return FALLBACK_GITHUB_DATA;
    }

    const ownRepos = repos.filter((repo) => !repo.fork);
    const totalStars = ownRepos.reduce(
      (sum, repo) => sum + (repo.stargazers_count ?? 0),
      0,
    );

    const recentRepos = ownRepos
      .filter((repo) => repo.name.toLowerCase() !== GITHUB_USERNAME.toLowerCase())
      .sort(
        (a, b) =>
          new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime(),
      )
      .slice(0, 4)
      .map((repo) => ({
        id: repo.id,
        name: repo.name,
        description: repo.description,
        htmlUrl: repo.html_url,
        homepage: repo.homepage && repo.homepage.trim() ? repo.homepage : null,
        language: repo.language,
        stars: repo.stargazers_count ?? 0,
        forks: repo.forks_count ?? 0,
        pushedAt: repo.pushed_at,
        updatedAt: repo.updated_at,
      }));

    return {
      username: user.login || GITHUB_USERNAME,
      name: user.name || "Rohit Kumar Singh",
      profileUrl: user.html_url || `https://github.com/${GITHUB_USERNAME}`,
      avatarUrl: user.avatar_url || FALLBACK_GITHUB_DATA.avatarUrl,
      publicRepos: user.public_repos ?? ownRepos.length,
      followers: user.followers ?? 0,
      following: user.following ?? 0,
      totalStars,
      languages: buildLanguageBreakdown(ownRepos),
      recentRepos,
      source: "live",
      fetchedAt: new Date().toISOString(),
    };
  } catch {
    return FALLBACK_GITHUB_DATA;
  }
}
