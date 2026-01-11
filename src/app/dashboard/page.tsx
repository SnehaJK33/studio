'use client';

import Link from 'next/link';
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  MessageCircle,
  TrendingUp,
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
import { JournalEntry, AssessmentResult } from '@/lib/types';
import { summarizeJournalEntries } from '@/ai/flows/summarize-journal-entries';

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
      limit(3)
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
    <Card className="xl:col-span-2">
      <CardHeader className="flex flex-row items-center">
        <div className="grid gap-2">
          <CardTitle>Recent Journal Entries</CardTitle>
          {isSummaryLoading && <Skeleton className="h-4 w-48" />}
          {!isSummaryLoading && summary && (
            <CardDescription>{summary}</CardDescription>
          )}
           {!isSummaryLoading && !summary && !isLoading && (
             <CardDescription>
                A look at your most recent reflections.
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
                      {entry.createdAt ? format(entry.createdAt.toDate(), 'MMMM d, yyyy') : 'Just now'}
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
                <TableCell colSpan={2} className="text-center text-muted-foreground">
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
            limit(3)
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
            <CardHeader>
                <CardTitle>Recent Assessments</CardTitle>
                <CardDescription>
                    Your latest self-assessment results.
                </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-8">
                 {isLoading ? (
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <div className="grid gap-1.5">
                               <Skeleton className="h-5 w-20" />
                               <Skeleton className="h-4 w-32" />
                            </div>
                            <Skeleton className="h-5 w-16 ml-auto" />
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="grid gap-1.5">
                               <Skeleton className="h-5 w-20" />
                               <Skeleton className="h-4 w-32" />
                            </div>
                            <Skeleton className="h-5 w-16 ml-auto" />
                        </div>
                    </div>
                ) : results && results.length > 0 ? (
                    results.map(result => (
                        <div key={result.id} className="flex items-center gap-4">
                            <div className="grid gap-1">
                                <p className="text-sm font-medium leading-none capitalize">{result.assessmentSlug}</p>
                                <p className="text-sm text-muted-foreground">
                                    Completed on {result.createdAt ? format(result.createdAt.toDate(), 'MMMM d, yyyy') : 'a moment ago'}
                                </p>
                            </div>
                            <div className={`ml-auto font-medium ${levelColor(result.level)}`}>{result.level}</div>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-muted-foreground">No assessments taken yet.</p>
                )}
            </CardContent>
        </Card>
    );
}


export default function Dashboard() {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Journal Entry</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">
              Write down your thoughts and feelings.
            </p>
            <Button size="sm" className="mt-2" asChild>
              <Link href="/dashboard/journal">Create Entry</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Companion</CardTitle>
            <MessageCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">
              Chat with your supportive AI friend.
            </p>
            <Button size="sm" className="mt-2" asChild>
              <Link href="/dashboard/chat">Start Chatting</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Your Mood</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Feeling Okay</div>
            <p className="text-xs text-muted-foreground">
              Based on your recent entries.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Now</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+573</div>
            <p className="text-xs text-muted-foreground">
              +201 since last hour
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <RecentJournalEntries />
        <RecentAssessments />
      </div>
    </>
  );
}
