import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import ProjectCard from "@/components/ProjectCard";
import Skills from "@/components/Skills";
import { Separator } from "@/components/ui/separator";
import type { GithubRepo, GithubUser } from "@/types/github";
import { Github } from "lucide-react";

async function getGithubData(username: string): Promise<{
  user: GithubUser | null;
  repos: GithubRepo[] | null;
  error?: string;
}> {
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        next: { revalidate: 3600 },
      }),
      fetch(`https://api.github.com/users/${username}/repos?sort=pushed&per_page=100`, {
        next: { revalidate: 3600 },
      }),
    ]);

    if (!userRes.ok) {
      return { user: null, repos: null, error: `Failed to fetch user data. Status: ${userRes.status}` };
    }
    if (!reposRes.ok) {
        return { user: null, repos: null, error: `Failed to fetch repository data. Status: ${reposRes.status}` };
    }

    const user: GithubUser = await userRes.json();
    const repos: GithubRepo[] = await reposRes.json();
    
    return { user, repos };
  } catch (error) {
    console.error("Failed to fetch GitHub data:", error);
    if (error instanceof Error) {
      return { user: null, repos: null, error: error.message };
    }
    return { user: null, repos: null, error: "An unknown error occurred" };
  }
}

export default async function Home() {
  const GITHUB_USERNAME = "Caseylitu9";
  const { user, repos, error } = await getGithubData(GITHUB_USERNAME);

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center bg-background text-destructive">
        <div className="text-center p-4">
          <h1 className="text-2xl font-bold">Failed to load GitHub data</h1>
          <p className="text-sm mt-2">{error}</p>
        </div>
      </div>
    );
  }

  if (!user || !repos) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <p>Loading portfolio...</p>
      </div>
    );
  }

  const sortedRepos = [...repos].sort(
    (a, b) => b.stargazers_count - a.stargazers_count
  );
  
  const userInitial = user.name ? user.name.charAt(0).toUpperCase() : GITHUB_USERNAME.charAt(0).toUpperCase();

  return (
    <div className="bg-background min-h-screen">
      <main className="container mx-auto px-4 py-8 md:py-16">
        <section className="flex flex-col md:flex-row items-center gap-6 mb-12 animate-in fade-in-0 zoom-in-95 duration-500">
          <Avatar className="h-24 w-24 md:h-32 md:w-32 border-4 border-card shadow-lg">
            <AvatarImage src={user.avatar_url} alt={user.name || GITHUB_USERNAME} />
            <AvatarFallback>{userInitial}</AvatarFallback>
          </Avatar>
          <div className="text-center md:text-left">
            <h1 className="text-4xl font-bold font-headline">{user.name || GITHUB_USERNAME}</h1>
            <p className="text-muted-foreground mt-2 max-w-xl">{user.bio}</p>
            <a
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="h-4 w-4" />
              <span>{GITHUB_USERNAME}</span>
            </a>
          </div>
        </section>

        <Skills repos={repos} />
        
        <Separator className="my-12" />

        <section className="animate-in fade-in-0 zoom-in-95 duration-500 delay-300">
          <h2 className="text-3xl font-bold font-headline mb-8 text-center md:text-left">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedRepos.map((repo) => (
              <ProjectCard key={repo.id} repo={repo} />
            ))}
          </div>
        </section>
      </main>
      <footer className="text-center py-6 text-sm text-muted-foreground">
        <p>Built with Next.js & Genkit. Hosted on Firebase.</p>
      </footer>
    </div>
  );
}
