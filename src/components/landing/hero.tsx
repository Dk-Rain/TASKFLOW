import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative w-full py-24 md:py-32 lg:py-48">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl/none font-headline">
              TaskFlow
            </h1>
            <p className="mx-auto max-w-[700px] text-foreground/80 md:text-xl">
              The smart way to organize your tasks. Focus on what matters most with AI-powered sorting and intuitive design.
            </p>
          </div>
          <div className="space-x-4">
            <Button size="lg">Get Started for Free</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
