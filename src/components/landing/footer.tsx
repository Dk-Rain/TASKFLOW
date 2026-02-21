import Link from 'next/link';
import { Button } from '../ui/button';
import { Github, Linkedin, Twitter, ListChecks } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-background border-t border-primary/10">
      <div className="container py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Link href="#" className="flex items-center gap-2">
            <ListChecks className="h-6 w-6 text-primary" />
            <p className="text-sm text-foreground/80 font-semibold">TaskFlow</p>
          </Link>
        </div>
        <p className="text-sm text-foreground/60">
          © {new Date().getFullYear()} TaskFlow Inc. All rights reserved.
        </p>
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
    </footer>
  );
}
