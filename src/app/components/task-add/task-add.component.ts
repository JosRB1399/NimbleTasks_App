import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { Router } from '@angular/router';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-add.component.html',
  styleUrls: ['./task-add.component.css']
})
export class TaskAddComponent implements OnInit {
  taskForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private router: Router
  ) {}

  ngOnInit() {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(5)]],
      assignee: ['', Validators.required],
      creationDate: ['', Validators.required],
      status: ['To Do', Validators.required]
    });
  }

  onSubmit() {
    if (this.taskForm.valid) {
      const formValue = this.taskForm.value;

      const newTask: Task = {
        id: Date.now(), // id temporal
        title: formValue.title,
        assignee: formValue.assignee,
        creationDate: formValue.creationDate,
        status: formValue.status
      };

      this.taskService.addTask(newTask).subscribe(() => {
        this.router.navigate(['/tasks']);
      });
    }
  }
}
