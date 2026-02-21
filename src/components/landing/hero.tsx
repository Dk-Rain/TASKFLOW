import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative w-full pt-32 pb-24 md:pt-40 md:pb-32 lg:pt-48 lg:pb-40 overflow-hidden">
      <div className="absolute inset-0 -z-10 h-full w-full">
        <img
          src="https://media.giphy.com/media/3o752oeUYz6S2SHi5W/giphy.gif"
          alt="Abstract background animation"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/80" />
      </div>
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-6 text-center">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl/none font-headline bg-clip-text text-transparent bg-gradient-to-tr from-yellow-300 via-amber-400 to-yellow-500">
              TaskFlow
            </h1>
            <p className="mx-auto max-w-[700px] text-foreground/80 md:text-xl">
              The smart way to organize your tasks. Focus on what matters most with AI-powered sorting and intuitive design.
            </p>
          </div>
          <div className="space-x-4">
            <Button size="lg" className="shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-shadow">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="ghost">Log In</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
