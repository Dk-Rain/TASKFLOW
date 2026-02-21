"use client";

import { useState, useTransition } from "react";
import {
  taskSmartSort,
  type TaskSmartSortOutput,
} from "@/ai/flows/task-smart-sort-flow";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import type { Task } from "@/lib/types";
import { Sparkles, Bot, Clock, Loader2 } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const initialTasks: Task[] = [
  {
    name: "Finish project proposal",
    priority: "high",
    description: "The client needs the draft by EOD tomorrow.",
  },
  {
    name: "Buy groceries",
    priority: "medium",
    description: "Milk, eggs, bread, and coffee.",
  },
  {
    name: "Schedule dentist appointment",
    priority: "low",
    description: "Check for a slot next week.",
  },
  {
    name: "Reply to team emails",
    priority: "high",
    description: "John and Sarah are blocked waiting for responses.",
  },
];

const priorityStyles = {
  low: "bg-green-400/10 text-green-400 border-green-400/20",
  medium: "bg-yellow-400/10 text-yellow-400 border-yellow-400/20",
  high: "bg-red-400/10 text-red-400 border-red-400/20",
};

export function AiDemo() {
  const [isPending, startTransition] = useTransition();
  const [sortedData, setSortedData] = useState<TaskSmartSortOutput | null>(null);
  const { toast } = useToast();

  const handleSmartSort = () => {
    startTransition(async () => {
      const result = await taskSmartSort({ tasks: initialTasks });
      if (result) {
        setSortedData(result);
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Could not sort tasks. Please try again.",
        });
      }
    });
  };

  return (
    <div className="container px-4 md:px-6">
      <div className="flex flex-col items-center space-y-4 text-center mb-12">
        <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">AI-Powered Sorting</div>
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          See the Magic in Action
        </h2>
        <p className="mx-auto max-w-[700px] text-foreground/80 md:text-xl/relaxed">
          Click the button to let our AI instantly organize a sample task list for optimal productivity.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 items-start max-w-6xl mx-auto">
        <Card className="bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Your Unsorted Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {initialTasks.map((task) => (
                <li key={task.name} className="p-4 rounded-lg border bg-background/50">
                  <div className="flex justify-between items-start">
                    <p className="font-semibold">{task.name}</p>
                    <Badge variant="outline" className={priorityStyles[task.priority]}>{task.priority}</Badge>
                  </div>
                  <p className="text-sm text-foreground/70 mt-1">{task.description}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        
        <div className="flex flex-col items-center justify-center h-full gap-4">
            <div className="hidden lg:flex w-24 h-24 bg-primary/10 rounded-full items-center justify-center">
                <Button onClick={handleSmartSort} disabled={isPending} size="lg" className="h-20 w-20 rounded-full shadow-lg shadow-primary/20">
                    {isPending ? (
                    <Loader2 className="h-6 w-6 animate-spin" />
                    ) : (
                    <Sparkles className="h-6 w-6" />
                    )}
                </Button>
            </div>
            <Button onClick={handleSmartSort} disabled={isPending} size="lg" className="w-full lg:hidden">
              {isPending ? (
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-5 w-5" />
              )}
              Smart Sort
            </Button>
        </div>

          <Card className="w-full">
            <CardHeader>
              <CardTitle>AI-Sorted Task List</CardTitle>
            </CardHeader>
            <CardContent>
              {isPending && (
                <div className="space-y-3 animate-pulse">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="p-4 rounded-lg border bg-muted/50 h-[68px]" />
                  ))}
                </div>
              )}
              {!isPending && !sortedData && (
                <div className="text-center py-10 text-foreground/60 flex flex-col items-center justify-center min-h-[460px] bg-primary/5 rounded-lg border-2 border-dashed border-primary/30">
                  <Bot size={48} className="text-primary/50 mb-4"/>
                  <p className="font-medium">The AI-sorted list will appear here.</p>
                  <p className="text-sm">Click the ✨ button to start!</p>
                </div>
              )}
              {sortedData && (
                <>
                <Card className="mb-4 bg-accent border-secondary">
                    <CardHeader className="flex-row items-start gap-3 pb-2">
                        <Bot className="h-5 w-5 flex-shrink-0 text-primary mt-1" />
                        <CardTitle className="text-base font-semibold">AI Strategy</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-foreground/80">{sortedData.overallReasoning}</p>
                    </CardContent>
                </Card>

                <Accordion type="single" collapsible className="w-full space-y-2" defaultValue="item-0">
                    {sortedData.sortedTasks.map((task, index) => (
                    <AccordionItem value={`item-${index}`} key={index} className="border rounded-lg bg-background transition-colors data-[state=open]:bg-accent">
                        <AccordionTrigger className="p-4 hover:no-underline font-semibold w-full text-left justify-between">
                            <div className="flex items-center gap-4">
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">{index + 1}</span>
                                {task.name}
                            </div>
                            <div className="flex items-center gap-4">
                                <Badge variant="outline" className={`${priorityStyles[task.priority]}`}>{task.priority}</Badge>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-4 pb-4">
                            <div className="p-3 rounded-md bg-background text-sm space-y-3 border-l-2 border-primary ml-5">
                                <div className="flex items-center gap-2 font-medium">
                                    <Clock className="h-4 w-4 text-primary"/>
                                    <p>Predicted Speed: <span className="font-semibold">{task.predictedCompletionSpeed}</span></p>
                                </div>
                                <div className="flex items-start gap-2 text-foreground/70">
                                    <Bot className="h-4 w-4 flex-shrink-0 mt-0.5 text-primary"/>
                                    <p>{task.aiReasoning}</p>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                    ))}
                </Accordion>
                </>
              )}
            </CardContent>
          </Card>
      </div>
    </div>
  );
}
