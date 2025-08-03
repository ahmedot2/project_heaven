"use client";

import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
import { summarizeContent, type SummarizeContentInput } from '@/ai/flows/content-summarization';
import { Skeleton } from './ui/skeleton';

interface AiSummaryProps {
  contentToSummarize: string;
  className?: string;
}

const GENAI_DISABLED_MESSAGE = "AI features are disabled. Please provide a Gemini API key in the .env file to enable them.";

export function AiSummary({ contentToSummarize, className }: AiSummaryProps) {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSummarize = async () => {
    if (summary) return; 

    setIsLoading(true);
    setError('');
    try {
      const input: SummarizeContentInput = { content: contentToSummarize };
      const result = await summarizeContent(input);
      setSummary(result.summary);
    } catch (e) {
      setError(GENAI_DISABLED_MESSAGE);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button 
          variant="ghost" 
          size="icon" 
          className={className} 
          onClick={handleSummarize}
          aria-label="Get AI Summary"
        >
          <Sparkles className="h-6 w-6" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg bg-background border-foreground/20 text-foreground">
        <DialogHeader>
          <DialogTitle className="text-accent font-headline uppercase tracking-tight flex items-center gap-2">
            <Sparkles className="h-5 w-5" />
            AI-Powered Summary
          </DialogTitle>
        </DialogHeader>
        <div className="py-4 text-left">
          {isLoading && (
            <div className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-[80%]" />
            </div>
          )}
          {error && <p className="text-destructive">{error}</p>}
          {summary && <DialogDescription className="text-lg text-foreground/90">{summary}</DialogDescription>}
        </div>
      </DialogContent>
    </Dialog>
  );
}
