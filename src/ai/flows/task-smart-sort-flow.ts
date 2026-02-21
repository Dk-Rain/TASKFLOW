'use server';
/**
 * @fileOverview A Genkit flow for intelligently sorting tasks based on optimal importance and predicted completion speed.
 *
 * - taskSmartSort - A function that handles the task smart sorting process.
 * - TaskSmartSortInput - The input type for the taskSmartSort function.
 * - TaskSmartSortOutput - The return type for the taskSmartSort function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TaskInputSchema = z.object({
  name: z.string().describe('The name of the task.'),
  priority: z.enum(['low', 'medium', 'high']).describe('The priority of the task.'),
  description: z.string().optional().describe('A brief description of the task.'),
});

const TaskSmartSortInputSchema = z.object({
  tasks: z.array(TaskInputSchema).describe('A list of tasks to be sorted by optimal importance and predicted completion speed.'),
});
export type TaskSmartSortInput = z.infer<typeof TaskSmartSortInputSchema>;

const SortedTaskOutputSchema = z.object({
  name: z.string().describe('The name of the task.'),
  priority: z.enum(['low', 'medium', 'high']).describe('The priority of the task.'),
  predictedCompletionSpeed: z.enum(['very fast', 'fast', 'medium', 'slow', 'very slow']).describe('The predicted speed of completing the task.'),
  aiReasoning: z.string().describe('Explanation for the task\'s position in the sorted list, considering its optimal importance and predicted completion speed.'),
});

const TaskSmartSortOutputSchema = z.object({
  sortedTasks: z.array(SortedTaskOutputSchema).describe('The list of tasks sorted by optimal importance and predicted completion speed.'),
  overallReasoning: z.string().describe('An overall explanation of the sorting strategy applied to the tasks.'),
});
export type TaskSmartSortOutput = z.infer<typeof TaskSmartSortOutputSchema>;

export async function taskSmartSort(input: TaskSmartSortInput): Promise<TaskSmartSortOutput> {
  return taskSmartSortFlow(input);
}

const smartSortPrompt = ai.definePrompt({
  name: 'smartSortPrompt',
  input: {schema: TaskSmartSortInputSchema},
  output: {schema: TaskSmartSortOutputSchema},
  prompt: `You are an expert task management assistant, skilled in optimizing task workflows for maximum efficiency.
Your goal is to intelligently sort a given list of tasks by their optimal importance, considering their inherent priority and predicting the completion speed for each.
Present the sorted tasks and provide clear reasoning for their order and predicted completion speed. Prioritize tasks that are both important and fast to complete.

Here is the list of tasks:
{{#each tasks}}
- Name: {{{this.name}}}
  Priority: {{{this.priority}}}
  {{#if this.description}}Description: {{{this.description}}}{{/if}}
{{/each}}

Please return the tasks in a sorted order, from most important/fastest to complete to least important/slowest to complete, combined with your expert reasoning for each task's placement and its predicted completion speed. Also, provide an overall reasoning for the sorting strategy.`,
});

const taskSmartSortFlow = ai.defineFlow(
  {
    name: 'taskSmartSortFlow',
    inputSchema: TaskSmartSortInputSchema,
    outputSchema: TaskSmartSortOutputSchema,
  },
  async input => {
    const {output} = await smartSortPrompt(input);
    return output!;
  }
);
