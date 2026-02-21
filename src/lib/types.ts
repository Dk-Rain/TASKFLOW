export type Priority = "low" | "medium" | "high";

export type Task = {
  name: string;
  priority: Priority;
  description?: string;
};
