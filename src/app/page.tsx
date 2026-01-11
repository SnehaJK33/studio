import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, MessageCircle, BookOpen, ClipboardList, LifeBuoy, Heart } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import SiteHeader from '@/components/site-header';

const features = [
  {
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    title: 'Private Journal',
    description: 'A safe and secure space to write down your thoughts and feelings without judgment.',
  },
  {
    icon: <MessageCircle className="h-8 w-8 text-primary" />,
    title: 'AI Companion',
    description: 'Chat with an empathetic AI that listens, supports, and encourages you.',
  },
  {
    icon: <ClipboardList className="h-8 w-8 text-primary" />,
    title: 'Self-Assessments',
    description: 'Gentle, non-diagnostic tests to better understand your emotional well-being.',
  },
    {
    icon: <Heart className="h-8 w-8 text-primary" />,
    title: 'Mood Tracking',
    description: 'Monitor your emotional trends over time to gain valuable self-awareness.',
  },
];

const heroImage = PlaceHolderImages.find(img => img.id === 'hero-calm-landscape');

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <SiteHeader />
      <main className="flex-1">
        <section className="relative w-full h-[60vh] md:h-[70vh] flex items-center justify-center text-center text-white">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 p-4 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
              Find Your Calm, Nurture Your Mind
            </h1>
            <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
              MindBloom is your private, supportive companion for emotional well-being.
              Journal, chat, and understand your feelings in a space designed just for you.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/signup">Get Started for Free</Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/login">I Have an Account</Link>
              </Button>
            </div>
          </div>
        </section>
        
        <section id="features" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold">A Safe Space for Your Thoughts</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Everything you need to reflect, understand, and grow.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="text-center border-0 shadow-none bg-transparent">
                  <CardHeader className="items-center">
                    <div className="bg-secondary p-4 rounded-full">
                      {feature.icon}
                    </div>
                    <CardTitle className="mt-4">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
               <div className="flex justify-center mb-4">
                 <LifeBuoy className="h-12 w-12 text-primary" />
               </div>
              <h2 className="text-3xl md:text-4xl font-bold">Your Privacy is Our Priority</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                We are committed to creating an environment where you feel secure and respected.
              </p>
            </div>
            <div className="mt-12 max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 text-lg">
                <div className="flex items-start gap-4">
                    <CheckCircle className="h-6 w-6 text-primary mt-1 shrink-0" />
                    <span>Your data is yours. We never sell it or share it.</span>
                </div>
                <div className="flex items-start gap-4">
                    <CheckCircle className="h-6 w-6 text-primary mt-1 shrink-0" />
                    <span>All your journal entries are encrypted and private to you.</span>
                </div>
                <div className="flex items-start gap-4">
                    <CheckCircle className="h-6 w-6 text-primary mt-1 shrink-0" />
                    <span>Our AI is designed to be supportive, not diagnostic.</span>
                </div>
                <div className="flex items-start gap-4">
                    <CheckCircle className="h-6 w-6 text-primary mt-1 shrink-0" />
                    <span>You are in control of your account and your information.</span>
                </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="py-8 bg-background border-t">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} MindBloom. All rights reserved.</p>
           <p className="text-sm mt-2">
            If you are in a crisis, please reach out to a professional. 
            <Link href="/resources" className="underline hover:text-primary ml-1">Find Help Here</Link>.
          </p>
        </div>
      </footer>
    </div>
  );
}
