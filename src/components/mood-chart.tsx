"use client"

import { useMemo } from "react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { format, startOfWeek, eachDayOfInterval, isSameDay } from 'date-fns';
import { MoodEntry, Mood } from "@/lib/types";
import { Skeleton } from "./ui/skeleton";

interface MoodChartProps {
    moodEntries: MoodEntry[] | null;
    isLoading: boolean;
}

const moodToValue: Record<Mood, number> = {
    'Sad': 1,
    'Anxious': 2,
    'Okay': 3,
    'Calm': 4,
    'Happy': 5,
}

const valueToMood: Record<number, Mood> = {
    1: 'Sad',
    2: 'Anxious',
    3: 'Okay',
    4: 'Calm',
    5: 'Happy',
}

const moodColor: Record<Mood, string> = {
    'Happy': 'hsl(var(--primary))',
    'Calm': '#3b82f6',
    'Okay': '#f59e0b',
    'Anxious': '#f97316',
    'Sad': '#ef4444',
}

export default function MoodChart({ moodEntries, isLoading }: MoodChartProps) {

    const data = useMemo(() => {
        const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
        const weekDays = eachDayOfInterval({ start: weekStart, end: new Date() });

        if (!moodEntries) {
            return weekDays.map(day => ({
                name: format(day, 'EEE'),
                mood: 0,
                fill: 'hsl(var(--muted))'
            }));
        }

        const dailyAverages = weekDays.map(day => {
            const entriesForDay = moodEntries.filter(entry => entry.createdAt && isSameDay(entry.createdAt.toDate(), day));
            if (entriesForDay.length === 0) {
                return {
                    name: format(day, 'EEE'),
                    mood: 0,
                    fill: 'hsl(var(--muted))'
                };
            }
            const avgMoodValue = entriesForDay.reduce((acc, entry) => acc + moodToValue[entry.mood], 0) / entriesForDay.length;
            const avgMood = valueToMood[Math.round(avgMoodValue)];

            return {
                name: format(day, 'EEE'),
                mood: avgMoodValue,
                fill: moodColor[avgMood]
            };
        });

        return dailyAverages;

    }, [moodEntries]);


    if (isLoading) {
        return <Skeleton className="h-[180px] w-full" />
    }

    const CustomTooltip = ({ active, payload, label }: any) => {
      if (active && payload && payload.length) {
        const moodValue = payload[0].value;
        const moodName = moodValue > 0 ? valueToMood[Math.round(moodValue)] : "No entry";
        return (
          <div className="rounded-lg border bg-background p-2 shadow-sm">
            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col">
                <span className="text-[0.70rem] uppercase text-muted-foreground">
                  Day
                </span>
                <span className="font-bold text-muted-foreground">{label}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[0.70rem] uppercase text-muted-foreground">
                  Avg. Mood
                </span>
                <span className="font-bold" style={{color: moodValue > 0 ? moodColor[moodName] : 'inherit'}}>{moodName}</span>
              </div>
            </div>
          </div>
        );
      }
      return null;
    };

    const hasData = moodEntries && moodEntries.length > 0;

    if (!hasData && !isLoading) {
        return (
            <div className="flex h-[180px] w-full items-center justify-center rounded-lg border-2 border-dashed bg-muted/50">
                <p className="text-sm text-muted-foreground">Log your mood to see your chart!</p>
            </div>
        )
    }

    return (
        <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                    <XAxis
                        dataKey="name"
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                    />
                    <YAxis
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => value > 0 ? valueToMood[value] : ''}
                        domain={[0, 5]}
                        ticks={[1, 2, 3, 4, 5]}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{fill: 'hsl(var(--accent))', opacity: 0.5}}/>
                    <Bar dataKey="mood" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}
