"use client";

import { useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import { assessments } from '@/lib/assessments';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { useUser, useFirestore } from '@/firebase';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

export default function AssessmentTestPage() {
  const params = useParams();
  const slug = params.slug as string;
  const assessment = assessments.find((a) => a.slug === slug);
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);

  if (!assessment) {
    notFound();
  }
  
  const totalScore = answers.reduce((acc, score) => acc + score, 0);

  const getResult = () => {
    if (totalScore <= assessment.results.low.threshold) {
      return { level: "Low" as const, feedback: assessment.results.low.feedback };
    }
    if (totalScore <= assessment.results.moderate.threshold) {
      return { level: "Moderate" as const, feedback: assessment.results.moderate.feedback };
    }
    return { level: "High" as const, feedback: assessment.results.high.feedback };
  };

  const saveResult = async () => {
      if (!user) return;

      const result = getResult();

      try {
          await addDoc(collection(firestore, `users/${user.uid}/testResults`), {
              userId: user.uid,
              assessmentSlug: slug,
              score: totalScore,
              level: result.level,
              createdAt: serverTimestamp(),
          });
          toast({ title: "Result Saved", description: "Your assessment result has been saved to your dashboard." });
      } catch (error) {
          console.error("Error saving assessment result: ", error);
          toast({ variant: 'destructive', title: "Save Failed", description: "Could not save your assessment result." });
      }
  }


  const handleNext = (score: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = score;
    setAnswers(newAnswers);

    if (currentQuestionIndex < assessment.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setShowResults(true);
      // We need to do this here because `answers` state isn't updated yet
      const finalAnswers = [...newAnswers, score];
      const finalScore = finalAnswers.reduce((acc, s) => acc + s, 0);
      
      // A slight delay to ensure the final score is calculated before saving.
      setTimeout(() => saveResult(), 100);
    }
  };

  const handleSelectOption = (score: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = score;
    setAnswers(newAnswers);
    // Automatically move to next question after a brief delay
    setTimeout(() => {
        if (currentQuestionIndex < assessment.questions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            setShowResults(true);
            saveResult();
        }
    }, 200);
  };
  
  const resetTest = () => {
      setCurrentQuestionIndex(0);
      setAnswers([]);
      setShowResults(false);
  }

  const progress = ((currentQuestionIndex + 1) / assessment.questions.length) * 100;
  const result = getResult();

  if (showResults) {
    return (
      <div className="flex items-center justify-center min-h-[calc(100vh-12rem)]">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Your Results</CardTitle>
            <CardDescription>{assessment.title}</CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-lg">Your Score: <span className="font-bold">{totalScore}</span></p>
            <p className={`text-xl font-bold ${
                result.level === "Low" ? "text-green-600" :
                result.level === "Moderate" ? "text-orange-500" :
                "text-red-600"
            }`}>
              Result: {result.level}
            </p>
            <p className="text-muted-foreground bg-muted p-4 rounded-lg">{result.feedback}</p>
            <p className="text-xs text-muted-foreground pt-4">
                Remember, this is not a diagnosis. If you have concerns, please consult a healthcare professional.
            </p>
            <div className="flex gap-4 justify-center pt-4">
                <Button onClick={resetTest} variant="outline">
                    <RefreshCw className="mr-2 h-4 w-4"/>
                    Take Again
                </Button>
                <Button asChild>
                    <Link href="/dashboard/assessments">
                        <ArrowLeft className="mr-2 h-4 w-4"/>
                        Back to Assessments
                    </Link>
                </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentQuestion = assessment.questions[currentQuestionIndex];

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-12rem)]">
        <Card className="w-full max-w-2xl">
        <CardHeader>
            <Progress value={progress} className="mb-4" />
            <CardTitle>
            Question {currentQuestionIndex + 1} of {assessment.questions.length}
            </CardTitle>
            <CardDescription className="text-lg pt-2">{currentQuestion.text}</CardDescription>
        </CardHeader>
        <CardContent>
            <RadioGroup
            onValueChange={(value) => handleSelectOption(parseInt(value))}
            className="space-y-2"
            >
            {currentQuestion.options.map((option, index) => (
                <Label
                key={index}
                className="flex items-center space-x-3 p-4 rounded-lg border hover:bg-accent has-[[data-state=checked]]:bg-accent transition-colors cursor-pointer"
                >
                <RadioGroupItem value={option.score.toString()} id={`q${currentQuestionIndex}-o${index}`} />
                <span>{option.text}</span>
                </Label>
            ))}
            </RadioGroup>
        </CardContent>
        </Card>
    </div>
  );
}
