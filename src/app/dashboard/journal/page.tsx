"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from 'date-fns';
import { collection, addDoc, query, where, getDocs, Timestamp, orderBy, serverTimestamp } from "firebase/firestore";
import { useFirestore, useUser, useCollection, useMemoFirebase } from "@/firebase";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { JournalEntry } from "@/lib/types";
import { Loader2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const formSchema = z.object({
  content: z.string().min(10, { message: "Entry must be at least 10 characters." }),
});

export default function JournalPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      content: "",
    },
  });

  const journalEntriesQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
        collection(firestore, "users", user.uid, "journalEntries"), 
        orderBy("createdAt", "desc")
    );
  }, [firestore, user]);

  const { data: entries, isLoading } = useCollection<JournalEntry>(journalEntriesQuery);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!user) return;
    setIsSubmitting(true);
    
    const entryData = {
        userId: user.uid,
        content: values.content,
        createdAt: serverTimestamp(),
    };

    try {
        await addDoc(collection(firestore, "users", user.uid, "journalEntries"), entryData);
        toast({
            title: "Entry saved",
            description: "Your thoughts are safe with us.",
        });
        form.reset();
    } catch (error: any) {
         toast({
            variant: "destructive",
            title: "Failed to save entry",
            description: error.message,
        });
    } finally {
        setIsSubmitting(false);
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>My Safe Space</CardTitle>
            <CardDescription>How are you feeling today?</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea
                          placeholder="Write whatever is on your mind. This space is just for you."
                          className="min-h-[200px]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Save Entry
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
      <div className="md:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Past Entries</CardTitle>
            <CardDescription>Your journey of thoughts.</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
                <div className="space-y-4">
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-20 w-full" />
                    <Skeleton className="h-20 w-full" />
                </div>
            ) : entries && entries.length > 0 ? (
              <div className="space-y-6">
                {entries.map((entry) => (
                  <div key={entry.id} className="border-b pb-4 last:border-b-0">
                    <p className="text-sm text-muted-foreground">
                      {entry.createdAt ? format(entry.createdAt.toDate(), 'MMMM d, yyyy - h:mm a') : 'Just now'}
                    </p>
                    <p className="mt-2 whitespace-pre-wrap">{entry.content}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground">
                You haven&apos;t written any entries yet.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
