'use client';

import Link from 'next/link';
import {
  ArrowUpRight,
  Lightbulb,
} from 'lucide-react';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit, Timestamp } from 'firebase/firestore';
import { format } from 'date-fns';
import { useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { JournalEntry, AssessmentResult, MoodEntry } from '@/lib/types';
import { summarizeJournalEntries } from '@/ai/flows/summarize-journal-entries';
import MoodTracker from '@/components/mood-tracker';
import MoodChart from '@/components/mood-chart';
import { dailyTips } from '@/lib/wellness-tips';

function RecentJournalEntries() {
  const { user } = useUser();
  const firestore = useFirestore();
  const [summary, setSummary] = useState('');
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);

  const journalEntriesQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(firestore, 'users', user.uid, 'journalEntries'),
      orderBy('createdAt', 'desc'),
      limit(5)
    );
  }, [firestore, user]);

  const { data: entries, isLoading } = useCollection<JournalEntry>(journalEntriesQuery);

  useEffect(() => {
    if (entries && entries.length > 0) {
      setIsSummaryLoading(true);
      const combinedEntries = entries.map(e => e.content).join('\n\n---\n\n');
      summarizeJournalEntries({ journalEntries: combinedEntries })
        .then(result => setSummary(result.summary))
        .finally(() => setIsSummaryLoading(false));
    }
  }, [entries]);

  return (
    <Card className="col-span-1 lg:col-span-2">
      <CardHeader className="flex flex-row items-center">
        <div className="grid gap-2">
          <CardTitle>Recent Journal Entries</CardTitle>
          {isSummaryLoading && <Skeleton className="h-4 w-48" />}
          {!isSummaryLoading && summary && (
            <CardDescription>{summary}</CardDescription>
          )}
           {!isSummaryLoading && !summary && !isLoading && (
             <CardDescription>
                Your most recent reflections. The AI summary will appear here once you have a few entries.
              </CardDescription>
           )}
        </div>
        <Button asChild size="sm" className="ml-auto gap-1">
          <Link href="/dashboard/journal">
            View All
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Entry Snippet</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <>
                <TableRow>
                  <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-full" /></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-full" /></TableCell>
                </TableRow>
              </>
            ) : entries && entries.length > 0 ? (
              entries.map(entry => (
                <TableRow key={entry.id}>
                  <TableCell>
                    <div className="font-medium">
                      {entry.createdAt ? format(entry.createdAt.toDate(), 'MMM d, yyyy') : 'Just now'}
                    </div>
                  </TableCell>
                  <TableCell>
                    {entry.content.substring(0, 100)}
                    {entry.content.length > 100 ? '...' : ''}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={2} className="text-center text-muted-foreground h-24">
                  No journal entries yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

function RecentAssessments() {
    const { user } = useUser();
    const firestore = useFirestore();

    const resultsQuery = useMemoFirebase(() => {
        if (!user) return null;
        return query(
            collection(firestore, `users/${user.uid}/testResults`),
            orderBy('createdAt', 'desc'),
            limit(5)
        );
    }, [user, firestore]);

    const { data: results, isLoading } = useCollection<AssessmentResult>(resultsQuery);

    const levelColor = (level: string) => {
        switch (level) {
            case 'Low': return 'text-green-600';
            case 'Moderate': return 'text-orange-500';
            case 'High': return 'text-red-600';
            default: return '';
        }
    }

    return (
        <Card>
            <CardHeader className="flex flex-row items-center">
                <div className="grid gap-2">
                    <CardTitle>Recent Assessments</CardTitle>
                    <CardDescription>
                        Your latest self-assessment results.
                    </CardDescription>
                </div>
                 <Button asChild size="sm" className="ml-auto gap-1">
                    <Link href="/dashboard/assessments">
                        View All
                        <ArrowUpRight className="h-4 w-4" />
                    </Link>
                </Button>
            </CardHeader>
            <CardContent className="grid gap-8">
                 {isLoading ? (
                    <div className="space-y-6">
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-12 w-full" />
                    </div>
                ) : results && results.length > 0 ? (
                    results.map(result => (
                        <div key={result.id} className="flex items-center gap-4">
                            <div className="grid gap-1">
                                <p className="text-sm font-medium leading-none capitalize">{result.assessmentSlug}</p>
                                <p className="text-sm text-muted-foreground">
                                    {result.createdAt ? format(result.createdAt.toDate(), 'MMM d, yyyy') : 'a moment ago'}
                                </p>
                            </div>
                            <div className={`ml-auto font-medium ${levelColor(result.level)}`}>{result.level}</div>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-muted-foreground h-24 flex items-center justify-center">No assessments taken yet.</p>
                )}
            </CardContent>
        </Card>
    );
}

function DailyTip() {
    const [tip, setTip] = useState('');

    useEffect(() => {
        const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).valueOf()) / 1000 / 60 / 60 / 24);
        setTip(dailyTips[dayOfYear % dailyTips.length]);
    }, []);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Daily Wellness Tip</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-start gap-4">
                    <Lightbulb className="h-6 w-6 text-primary mt-1 shrink-0"/>
                    <p className="text-muted-foreground">{tip}</p>
                </div>
            </CardContent>
        </Card>
    )
}


export default function Dashboard() {
    const { user } = useUser();
    const firestore = useFirestore();

    const moodEntriesQuery = useMemoFirebase(() => {
        if (!user) return null;
        return query(
            collection(firestore, `users/${user.uid}/moodEntries`),
            orderBy('createdAt', 'desc')
        );
    }, [user, firestore]);
    
    const { data: moodEntries, isLoading: isLoadingMoods } = useCollection<MoodEntry>(moodEntriesQuery);

  return (
    <div className="flex flex-col gap-8">
       <div className="flex flex-col gap-2">
            <h1 className="text-3xl font-bold tracking-tight">
                Welcome back, {user?.displayName || user?.email?.split('@')[0] || 'friend'}!
            </h1>
            <p className="text-muted-foreground">
                Here&apos;s a look at your personal safe space.
            </p>
       </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Track Your Mood</CardTitle>
            <CardDescription>How are you feeling right now?</CardDescription>
          </CardHeader>
          <CardContent>
            <MoodTracker />
          </CardContent>
        </Card>
        <DailyTip />
      </div>
       <div className="grid gap-6 md:grid-cols-1">
        <Card>
          <CardHeader>
              <CardTitle>Your Mood Over Time</CardTitle>
              <CardDescription>A look at your recent emotional patterns.</CardDescription>
          </CardHeader>
          <CardContent>
              <MoodChart moodEntries={moodEntries} isLoading={isLoadingMoods} />
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <RecentJournalEntries />
        <RecentAssessments />
      </div>
    </div>
  );
}
