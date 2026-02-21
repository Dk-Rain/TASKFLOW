import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Quote } from "lucide-react";

const testimonials = [
  {
    image: PlaceHolderImages['testimonial-1'],
    name: "Sarah Jones",
    title: "Product Manager, Innovate Inc.",
    quote: "TaskFlow has completely revolutionized my workflow. The AI Smart Sort feature is a game-changer, helping me focus on what truly matters. I'm more organized and productive than ever before.",
  },
  {
    image: PlaceHolderImages['testimonial-2'],
    name: "Mark Chen",
    title: "Freelance Developer",
    quote: "As a freelancer juggling multiple projects, staying organized is key. TaskFlow's clean interface and powerful features keep me on track. I can't imagine my workday without it.",
  },
  {
    image: PlaceHolderImages['testimonial-3'],
    name: "Emily Rodriguez",
    title: "Student & Team Lead",
    quote: "Managing group projects and my own coursework was a nightmare. TaskFlow makes it easy to delegate, track deadlines, and see our progress. It's an essential tool for any student.",
  },
];

export function Testimonials() {
  return (
    <div className="container px-4 md:px-6">
      <div className="flex flex-col items-center space-y-4 text-center">
        <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Wall of Love</div>
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Loved by Users Worldwide
        </h2>
        <p className="mx-auto max-w-[700px] text-foreground/80 md:text-xl/relaxed">
            See what our amazing users have to say about TaskFlow.
        </p>
      </div>
      <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-2 md:grid-cols-3 lg:gap-12 mt-12">
        {testimonials.map((testimonial, i) => (
          <Card key={i} className="flex flex-col bg-card/80 backdrop-blur-sm border-primary/10 hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
            <CardContent className="pt-6 flex-grow flex flex-col">
              <Quote className="w-8 h-8 text-primary/50 mb-4" />
              <blockquote className="text-foreground/90 font-medium leading-snug flex-grow">
                “{testimonial.quote}”
              </blockquote>
            </CardContent>
            <div className="bg-background/50 p-6 flex items-center gap-4 mt-auto rounded-b-lg">
              <Avatar className="h-12 w-12 border-2 border-primary/50">
                <Image 
                    src={testimonial.image.imageUrl} 
                    alt={testimonial.image.description} 
                    width={100}
                    height={100}
                    data-ai-hint={testimonial.image.imageHint}
                />
                <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{testimonial.name}</p>
                <p className="text-sm text-foreground/80">{testimonial.title}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
