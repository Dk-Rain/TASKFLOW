import Link from 'next/link';
import { Button } from '../ui/button';
import { Github, Linkedin, Twitter, ListChecks, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-background border-t border-primary/10">
      <div className="container py-8 px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-2">
            <Link href="#" className="flex items-center gap-2">
              <ListChecks className="h-6 w-6 text-primary" />
              <p className="text-sm text-foreground/80 font-semibold">TaskFlow</p>
            </Link>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-sm text-foreground/70">
            <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>Port Harcourt, Rivers, Nigeria</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
              <Link href="#" aria-label="Twitter">
                <Twitter className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <Link href="#" aria-label="GitHub">
                <Github className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <Link href="#" aria-label="LinkedIn">
                <Linkedin className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
        <div className="mt-8 border-t border-primary/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-foreground/60 gap-4">
          <p>© {new Date().getFullYear()} TaskFlow Inc. All rights reserved.</p>
          <p>
            Designed by{' '}
            <Link 
              href="https://dkrain.netlify.app/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="font-semibold text-primary/90 hover:text-primary hover:underline underline-offset-4 transition-all hover:drop-shadow-[0_0_3px_hsl(var(--primary))]">
              DKRain
            </Link>{' '}
            for Elevvo Intenship
          </p>
        </div>
      </div>
    </footer>
  );
}
