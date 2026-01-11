'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { Eye, Ear, Hand, Utensils, Nose } from 'lucide-react';

const steps = [
  {
    title: '5 Things You Can See',
    description: 'Look around you and name five things you can see. Notice their colors, shapes, and textures.',
    icon: <Eye className="h-8 w-8 text-primary" />,
  },
  {
    title: '4 Things You Can Feel',
    description: 'Notice four things you can feel with your body. The chair beneath you, your feet on the floor, the fabric of your clothes.',
    icon: <Hand className="h-8 w-8 text-primary" />,
  },
  {
    title: '3 Things You Can Hear',
    description: 'Listen closely and identify three sounds. It could be the hum of a fan, birds chirping, or distant traffic.',
    icon: <Ear className="h-8 w-8 text-primary" />,
  },
  {
    title: '2 Things You Can Smell',
    description: 'Pay attention to two smells in your environment. Maybe it\'s coffee brewing, a fragrant flower, or the clean scent of the air.',
    icon: <Nose className="h-8 w-8 text-primary" />,
  },
  {
    title: '1 Thing You Can Taste',
    description: 'Focus on one thing you can taste. You could take a sip of water, notice the taste in your mouth, or chew a piece of gum.',
    icon: <Utensils className="h-8 w-8 text-primary" />,
  },
  {
    title: 'You are Present',
    description: 'You have completed the exercise. Take a deep breath and notice how you feel now.',
    icon: <div />,
  },
];

export default function GroundingTechnique() {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
  };

  const step = steps[currentStep];

  return (
    <div className="flex flex-col items-center justify-center space-y-8 p-8 bg-muted rounded-lg text-center">
      <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary/10">
        {step.icon}
      </div>
      <div className="min-h-[100px]">
        <h3 className="text-2xl font-bold">{step.title}</h3>
        <p className="text-muted-foreground mt-2 max-w-sm mx-auto">{step.description}</p>
      </div>

      {currentStep < steps.length - 1 ? (
        <Button onClick={handleNext}>Next</Button>
      ) : (
        <Button onClick={handleReset}>Start Over</Button>
      )}
    </div>
  );
}
