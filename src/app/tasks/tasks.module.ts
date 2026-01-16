import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskListComponent } from './task-list/task-list.component';
import { SharedModule } from '../shared/shared.module';
import { TasksRoutingModule } from './tasks-routing.module';import { TaskDetailComponent } from './task-detail/task-detail.component';
import { TaskUpsertComponent } from './task-upsert/task-upsert.component';
import { TranslateModule } from '@ngx-translate/core';

@NgModule({
  declarations: [TaskListComponent, TaskDetailComponent, TaskUpsertComponent],
  imports: [
    CommonModule,
    SharedModule,
    TasksRoutingModule,
    TranslateModule   
  ]
})
export class TasksModule { }
