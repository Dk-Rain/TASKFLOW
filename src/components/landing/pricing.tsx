import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "₦0",
    period: "/month",
    description: "For individuals getting started with task management.",
    features: ["Up to 100 tasks", "Basic task organization", "1 user"],
    isPopular: false,
  },
  {
    name: "Pro",
    price: "₦3,500",
    period: "/user/month",
    description: "For professionals who need more power and features.",
    features: ["Unlimited tasks", "AI Smart Sort", "Advanced reporting", "Priority support"],
    isPopular: true,
  },
  {
    name: "Team",
    price: "₦7,000",
    period: "/user/month",
    description: "For teams to collaborate and track work together.",
    features: ["All Pro features", "Team workspaces", "User roles & permissions", "Centralized billing"],
    isPopular: false,
  },
];

export function Pricing() {
  return (
    <div className="container px-4 md:px-6">
      <div className="flex flex-col items-center space-y-4 text-center">
        <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Pricing</div>
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          Find the perfect plan
        </h2>
        <p className="mx-auto max-w-[700px] text-foreground/80 md:text-xl/relaxed">
          Start for free, then upgrade as you grow. All plans include our core features.
        </p>
      </div>
      <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-2 md:grid-cols-3 lg:gap-12 mt-12">
        {plans.map((plan) => (
          <Card key={plan.name} className={cn(
              "flex flex-col bg-card/80 backdrop-blur-sm border-primary/10 transition-all",
              plan.isPopular ? "border-primary ring-2 ring-primary shadow-2xl shadow-primary/20" : "hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10"
            )}>
            {plan.isPopular && (
              <div className="bg-primary text-primary-foreground text-center text-sm font-semibold py-1.5 rounded-t-lg">
                Most Popular
              </div>
            )}
            <CardHeader>
              <CardTitle className={cn(plan.isPopular && "text-primary")}>{plan.name}</CardTitle>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-foreground/70">{plan.period}</span>
              </div>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <Check className="h-5 w-5 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant={plan.isPopular ? "default" : "outline"}>
                Choose Plan
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
