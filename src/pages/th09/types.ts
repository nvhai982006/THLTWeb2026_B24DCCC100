export type TaskStatus = 'To Do' | 'In Progress' | 'Done';
export type TaskPriority = 'High' | 'Medium' | 'Low';

export interface Task {
  _id: string;
  title: string;
  description: string;
  deadline: string;
  priority: TaskPriority;
  tags: string[];
  status: TaskStatus;
}
