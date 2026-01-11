
"use client";

import { Smile, Annoyed, Frown, Meh, Sparkles } from 'lucide-react';
import { useUser, useFirestore, addDocumentNonBlocking } from '@/firebase';
import { collection, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Button } from '@/components/ui/button';
import type { Mood } from '@/lib/types';

const moods: { name: Mood; icon: React.ReactNode }[] = [
    { name: 'Happy', icon: <Smile className="h-8 w-8 text-green-500" /> },
    { name: 'Calm', icon: <Sparkles className="h-8 w-8 text-blue-500" /> },
    { name: 'Okay', icon: <Meh className="h-8 w-8 text-yellow-500" /> },
    { name: 'Anxious', icon: <Annoyed className="h-8 w-8 text-orange-500" /> },
    { name: 'Sad', icon: <Frown className="h-8 w-8 text-red-500" /> },
];

export default function MoodTracker() {
    const { user } = useUser();
    const firestore = useFirestore();
    const { toast } = useToast();

    const handleMoodSelect = async (mood: Mood) => {
        if (!user || !firestore) {
            toast({
                variant: 'destructive',
                title: 'Not logged in',
                description: 'You must be logged in to track your mood.',
            });
            return;
        }

        const moodData = {
            userId: user.uid,
            mood: mood,
            createdAt: serverTimestamp(),
        };

        addDocumentNonBlocking(collection(firestore, `users/${user.uid}/moodEntries`), moodData);
        
        toast({
            title: 'Mood logged',
            description: `You've logged your mood as: ${mood}`,
        });
    };

    return (
        <TooltipProvider>
            <div className="flex justify-around items-center p-4 rounded-lg bg-background">
                {moods.map(({ name, icon }) => (
                    <Tooltip key={name}>
                        <TooltipTrigger asChild>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-16 w-16 rounded-full transform transition-transform hover:scale-110"
                                onClick={() => handleMoodSelect(name)}
                            >
                                {icon}
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>{name}</p>
                        </TooltipContent>
                    </Tooltip>
                ))}
            </div>
        </TooltipProvider>
    );
}
