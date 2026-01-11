'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import GuidedBreathing from '@/components/guided-breathing';
import GroundingTechnique from '@/components/grounding-technique';

export default function ExercisesPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Mindfulness Exercises</h1>
        <p className="text-muted-foreground mt-1">
          Simple techniques to help you find calm and stay present.
        </p>
      </div>
      <Tabs defaultValue="breathing" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="breathing">Guided Breathing</TabsTrigger>
          <TabsTrigger value="grounding">Grounding Technique</TabsTrigger>
        </TabsList>
        <TabsContent value="breathing">
          <Card>
            <CardHeader>
              <CardTitle>4-7-8 Breathing</CardTitle>
              <CardDescription>
                A simple rhythm to calm a busy mind. Inhale for 4s, hold for 7s, exhale for 8s.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <GuidedBreathing />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="grounding">
          <Card>
            <CardHeader>
              <CardTitle>5-4-3-2-1 Grounding Method</CardTitle>
              <CardDescription>
                Use your five senses to bring yourself back to the present moment.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <GroundingTechnique />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
