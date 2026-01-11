import SiteHeader from '@/components/site-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, Globe } from 'lucide-react';
import Link from 'next/link';

const emergencyResources = [
  {
    name: 'National Suicide Prevention Lifeline',
    phone: '988',
    website: 'https://988lifeline.org/',
    description: 'Free and confidential support for people in distress, prevention and crisis resources for you or your loved ones.',
  },
  {
    name: 'Crisis Text Line',
    phone: 'Text HOME to 741741',
    website: 'https://www.crisistextline.org/',
    description: 'Connect with a Crisis Counselor for free, 24/7 support. Text from anywhere in the US.',
  },
  {
    name: 'The Trevor Project',
    phone: '1-866-488-7386',
    website: 'https://www.thetrevorproject.org/',
    description: 'The world’s largest suicide prevention and crisis intervention organization for LGBTQ (lesbian, gay, bisexual, transgender, queer, and questioning) young people.',
  },
  {
    name: 'NAMI (National Alliance on Mental Illness)',
    phone: '1-800-950-NAMI (6264)',
    website: 'https://www.nami.org/Home',
    description: 'The nation’s largest grassroots mental health organization dedicated to building better lives for the millions of Americans affected by mental illness.',
  },
];

export default function ResourcesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <SiteHeader />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12 md:py-20">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Emergency Resources</h1>
            <p className="mt-4 text-lg text-muted-foreground">
              If you are in a crisis or any other person may be in danger, please use these resources to get help immediately.
            </p>
            <p className="mt-2 text-md font-semibold text-destructive">
                This website is not a substitute for professional medical advice, diagnosis, or treatment.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {emergencyResources.map((resource) => (
              <Card key={resource.name}>
                <CardHeader>
                  <CardTitle className="text-xl">{resource.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{resource.description}</p>
                  <div className="flex items-center gap-4">
                    <Phone className="h-5 w-5 text-primary" />
                    <span className="font-semibold">{resource.phone}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Globe className="h-5 w-5 text-primary" />
                    <Link href={resource.website} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline">
                      Visit Website
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
       <footer className="py-8 bg-background border-t">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} MindBloom. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
