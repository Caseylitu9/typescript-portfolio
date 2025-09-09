import type { GithubRepo } from '@/types/github';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Code, ExternalLink, GitFork, Star } from 'lucide-react';

interface ProjectCardProps {
  repo: GithubRepo;
}

export default function ProjectCard({ repo }: ProjectCardProps) {
  return (
    <Card className="flex flex-col h-full transition-shadow duration-300 hover:shadow-accent/20 hover:shadow-xl border-border">
      <CardHeader>
        <CardTitle>{repo.name}</CardTitle>
        <CardDescription className="flex-grow min-h-[40px]">
          {repo.description || 'No description available.'}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        {repo.language && (
          <div className="flex items-center gap-2">
            <Code className="h-4 w-4 text-muted-foreground" />
            <Badge variant="outline">{repo.language}</Badge>
          </div>
        )}
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4" />
            <span>{repo.stargazers_count}</span>
          </div>
          <div className="flex items-center gap-1">
            <GitFork className="h-4 w-4" />
            <span>{repo.forks_count}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild variant="secondary" className="w-full bg-secondary hover:bg-accent/20">
          <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
            View on GitHub
            <ExternalLink className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
