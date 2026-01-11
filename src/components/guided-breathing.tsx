'use client';

import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Play, Pause } from 'lucide-react';

export default function GuidedBreathing() {
  const [isBreathing, setIsBreathing] = useState(false);
  const [animationState, setAnimationState] = useState('waiting'); // waiting, inhale, hold, exhale
  const [textState, setTextState] = useState('Start');

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isBreathing) {
      // Sequence: Inhale (4s) -> Hold (7s) -> Exhale (8s)
      const sequence = () => {
        setTextState('Breathe In...');
        setAnimationState('inhale');
        timer = setTimeout(() => {
          setTextState('Hold...');
          setAnimationState('hold');
          timer = setTimeout(() => {
            setTextState('Breathe Out...');
            setAnimationState('exhale');
            timer = setTimeout(sequence, 8000); // Restart after exhale
          }, 7000);
        }, 4000);
      };
      sequence();
    } else {
      setAnimationState('waiting');
      setTextState('Start');
    }

    return () => clearTimeout(timer);
  }, [isBreathing]);

  const getAnimationClass = () => {
    switch (animationState) {
      case 'inhale':
        return 'animate-inhale';
      case 'hold':
        return 'animate-hold';
      case 'exhale':
        return 'animate-exhale';
      default:
        return '';
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-8 p-8 bg-muted rounded-lg">
      <div className="relative w-48 h-48 flex items-center justify-center">
        <div
          className={`absolute w-full h-full bg-primary/20 rounded-full ${getAnimationClass()}`}
          style={{ transformOrigin: 'center' }}
        />
        <div
          className={`w-24 h-24 bg-primary rounded-full transition-transform duration-2000 ease-in-out`}
        />
        <p className="absolute text-xl font-medium text-primary-foreground">
          {textState}
        </p>
      </div>
      <Button
        onClick={() => setIsBreathing(!isBreathing)}
        className="w-32"
        variant="secondary"
      >
        {isBreathing ? <Pause className="mr-2" /> : <Play className="mr-2" />}
        {isBreathing ? 'Pause' : 'Start'}
      </Button>

      <style jsx>{`
        @keyframes inhale {
          from {
            transform: scale(0.5);
            opacity: 0.5;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        @keyframes hold {
          from {
            transform: scale(1);
            opacity: 1;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        @keyframes exhale {
          from {
            transform: scale(1);
            opacity: 1;
          }
          to {
            transform: scale(0.5);
            opacity: 0.5;
          }
        }
        .animate-inhale {
          animation: inhale 4s ease-in-out forwards;
        }
        .animate-hold {
          animation: hold 7s ease-in-out forwards;
        }
        .animate-exhale {
          animation: exhale 8s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
}
