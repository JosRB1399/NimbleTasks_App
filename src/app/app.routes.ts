import { Routes } from '@angular/router';
import { TaskBoardComponent } from './components/task-board/task-board.component';
import { TaskAddComponent } from './components/task-add/task-add.component';

export const routes: Routes = [
  { path: '', redirectTo: 'tasks', pathMatch: 'full' },
  { path: 'tasks', component: TaskBoardComponent },
  { path: 'tasks/add', component: TaskAddComponent }
];
