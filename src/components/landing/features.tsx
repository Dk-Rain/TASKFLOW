import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ListPlus, Sparkles, CheckCircle2 } from "lucide-react";

const features = [
  {
    icon: <ListPlus className="h-8 w-8 text-primary" />,
    title: "Intuitive Task Management",
    description: "Quickly add, organize, and prioritize your tasks with a clean, intuitive interface. Set due dates and get reminders to stay on track.",
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: "AI-Powered Smart Sort",
    description: "Let our AI intelligently sort your tasks by priority and predicted completion time, so you always know what to focus on next.",
  },
  {
    icon: <CheckCircle2 className="h-8 w-8 text-primary" />,
    title: "Seamless Progress Tracking",
    description: "Visually track your progress, mark tasks as complete, and get a satisfying overview of your accomplishments.",
  },
];

export function Features() {
  return (
    <div className="container px-4 md:px-6">
      <div className="flex flex-col items-center space-y-4 text-center">
        <div className="space-y-2">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Key Features</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Everything you need, nothing you don't.
          </h2>
          <p className="mx-auto max-w-[700px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            TaskFlow is packed with features to help you be more productive.
          </p>
        </div>
      </div>
      <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:grid-cols-3 lg:gap-12 mt-12">
        {features.map((feature, i) => (
          <Card key={i} className="text-left bg-card/80 backdrop-blur-sm border-primary/10 hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
            <CardHeader>
              {feature.icon}
              <CardTitle>{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
