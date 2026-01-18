
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Quote } from 'lucide-react';
import { dailyQuotes } from '@/lib/quotes';

export default function DailyQuote() {
    const [quote, setQuote] = useState('');

    useEffect(() => {
        // Use day of the year to get a consistent quote for the day
        const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).valueOf()) / 1000 / 60 / 60 / 24);
        setQuote(dailyQuotes[dayOfYear % dailyQuotes.length]);
    }, []);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Quote for the Day</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-start gap-4">
                    <Quote className="h-6 w-6 text-primary mt-1 shrink-0"/>
                    <p className="text-muted-foreground italic">"{quote}"</p>
                </div>
            </CardContent>
        </Card>
    )
}
