import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TaskListComponent } from './task-list/task-list.component';
import { TaskDetailComponent } from './task-detail/task-detail.component';
import { TaskUpsertComponent } from './task-upsert/task-upsert.component';

const routes: Routes = [
  { path: '', component: TaskListComponent },
  { path: 'new', component: TaskUpsertComponent },
  { path: ':id', component: TaskDetailComponent },
  { path: ':id/edit', component: TaskUpsertComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TasksRoutingModule {}
