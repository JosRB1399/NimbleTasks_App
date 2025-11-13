import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-card',
  templateUrl: './task-card.component.html',
  styleUrls: ['./task-card.component.css'],
  standalone: true,
  imports: [CommonModule] // <- necesario para pipes como date
})
export class TaskCardComponent {
  @Input() task!: Task;
}
