export interface Task {
  id: number;
  title: string;
  assignee: string; // coincide con JSON
  status: 'To Do' | 'In Progress' | 'Completed' | 'Live';
  creationDate: string; // coincide con JSON
}
