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
import { Sparkles, Bot, Clock, ArrowRight, Loader2 } from "lucide-react";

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
  low: "bg-green-500/20 text-green-700 dark:text-green-400 border-green-500/30",
  medium: "bg-yellow-500/20 text-yellow-700 dark:text-yellow-400 border-yellow-500/30",
  high: "bg-red-500/20 text-red-700 dark:text-red-400 border-red-500/30",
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
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          See the Magic in Action
        </h2>
        <p className="mx-auto max-w-[700px] text-foreground/80 md:text-xl/relaxed">
          Click the button to let our AI instantly organize a sample task list for optimal productivity.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start max-w-6xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Your Unsorted Tasks</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {initialTasks.map((task) => (
                <li key={task.name} className="p-4 rounded-lg border bg-card">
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
          <Button onClick={handleSmartSort} disabled={isPending} size="lg">
            {isPending ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-5 w-5" />
            )}
            Smart Sort
            <ArrowRight className="ml-2 h-5 w-5 lg:hidden" />
          </Button>

          <Card className="w-full">
            <CardHeader>
              <CardTitle>AI-Sorted Task List</CardTitle>
            </CardHeader>
            <CardContent>
              {isPending && (
                <div className="space-y-3 animate-pulse">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="p-4 rounded-lg border bg-muted/50 h-[88px]" />
                  ))}
                </div>
              )}
              {!isPending && !sortedData && (
                <div className="text-center py-10 text-foreground/60">
                  <p>Click "Smart Sort" to see the result</p>
                </div>
              )}
              {sortedData && (
                <>
                <Card className="mb-4 bg-accent/50 border-accent">
                    <CardHeader className="flex-row items-start gap-3 pb-2">
                        <Bot className="h-5 w-5 flex-shrink-0 text-primary mt-1" />
                        <CardTitle className="text-base">AI Strategy</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-accent-foreground/80">{sortedData.overallReasoning}</p>
                    </CardContent>
                </Card>
                <ul className="space-y-3">
                  {sortedData.sortedTasks.map((task, index) => (
                    <li key={index} className="p-4 rounded-lg border bg-card">
                      <div className="flex justify-between items-start">
                        <p className="font-semibold">{task.name}</p>
                        <Badge variant="outline" className={priorityStyles[task.priority]}>{task.priority}</Badge>
                      </div>
                      <div className="mt-2 p-3 rounded-md bg-muted/50 text-sm space-y-2">
                        <div className="flex items-center gap-2 font-medium">
                            <Clock className="h-4 w-4 text-primary"/> 
                            <p>Predicted Speed: <span className="font-semibold">{task.predictedCompletionSpeed}</span></p>
                        </div>
                         <div className="flex items-start gap-2 text-foreground/70">
                            <Bot className="h-4 w-4 flex-shrink-0 mt-0.5 text-primary"/> 
                            <p>{task.aiReasoning}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
