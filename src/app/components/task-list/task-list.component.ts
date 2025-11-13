import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {
  tasks: any[] = [];
  isLoading = true; // ✅ BONUS: indicador de carga

  constructor(private http: HttpClient) {}

  ngOnInit() {
    // Simulamos un pequeño retraso para mostrar el loader
    setTimeout(() => {
      this.http.get<any[]>('http://localhost:3000/tasks').subscribe({
        next: (data) => {
          this.tasks = data;
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Error al cargar tareas:', err);
          this.isLoading = false;
        }
      });
    }, 1500);
  }
}
