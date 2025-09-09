'use client';

import { useState } from 'react';
import type { GithubRepo } from '@/types/github';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getSuggestedSkills } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

interface SkillsProps {
  repos: GithubRepo[];
}

export default function Skills({ repos }: SkillsProps) {
  const [suggestedSkills, setSuggestedSkills] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSuggestSkills = async () => {
    setIsLoading(true);
    setSuggestedSkills([]);

    const repoNames = repos.map((repo) => repo.name);
    const repoLanguages = repos
      .map((repo) => repo.language)
      .filter((lang): lang is string => lang !== null);
    
    const uniqueLanguages = [...new Set(repoLanguages)];

    if (uniqueLanguages.length === 0) {
      toast({
        variant: 'destructive',
        title: 'No Languages Found',
        description: 'Could not find any languages in the repositories to suggest skills.',
      });
      setIsLoading(false);
      return;
    }

    const result = await getSuggestedSkills({ repoNames, repoLanguages: uniqueLanguages });

    if (result.success && result.skills) {
      setSuggestedSkills(result.skills);
    } else {
      toast({
        variant: 'destructive',
        title: 'AI Suggestion Error',
        description: result.error,
      });
    }

    setIsLoading(false);
  };

  return (
    <Card className="animate-in fade-in-0 zoom-in-95 duration-500">
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <CardTitle>AI Skill Suggestions</CardTitle>
          <CardDescription>Based on public repository languages.</CardDescription>
        </div>
        <Button onClick={handleSuggestSkills} disabled={isLoading} className="bg-primary hover:bg-primary/90">
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4" />
            )}
            Suggest Skills
          </Button>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex justify-center items-center h-20">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : suggestedSkills.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {suggestedSkills.map((skill) => (
              <Badge key={skill} variant="default" className="bg-accent text-accent-foreground hover:bg-accent/80 text-sm px-3 py-1">
                {skill}
              </Badge>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-sm">
            Click "Suggest Skills" to see what programming languages I might know based on my public repositories.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
