import { Routes } from '@angular/router';
import { ProjectListComponent } from './components/project-list/project-list.component';
import { BoardComponent } from './components/board/board.component';

export const routes: Routes = [
  { path: '', component: ProjectListComponent },
  { path: 'board/:id', component: BoardComponent }
];
