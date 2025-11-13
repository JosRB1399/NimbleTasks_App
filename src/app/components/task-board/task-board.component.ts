import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { TaskCardComponent } from '../task-card/task-card.component';

@Component({
  selector: 'app-task-board',
  standalone: true,
  imports: [CommonModule, TaskCardComponent], // 👈 agrega esto
  templateUrl: './task-board.component.html',
  styleUrls: ['./task-board.component.css']
})
export class TaskBoardComponent implements OnInit {
  tasks: Task[] = [];
  currentUser: string = 'Josué Rubio';

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.getTasks().subscribe({
      next: (data) => {
        console.log('Tareas cargadas:', data);
        this.tasks = data.filter(t => t.assignee === this.currentUser);
      },
      error: (err) => console.error('Error cargando tareas', err)
    });
  }

  filterByEstado(status: string): Task[] {
    return this.tasks.filter(t => t.status === status);
  }
}
