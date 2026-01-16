import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { PageWrapperComponent } from './components/page-wrapper/page-wrapper.component';
import { TaskCardComponent } from './components/task-card/task-card.component';
import { StatusTagComponent } from './components/status-tag/status-tag.component';
import { PaginationComponent } from './components/pagination/pagination.component';

@NgModule({
  declarations: [
    PageWrapperComponent,
    TaskCardComponent,
    StatusTagComponent,
    PaginationComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ],
  exports: [
    PageWrapperComponent,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TaskCardComponent,
    StatusTagComponent,
    PaginationComponent
  ]
})
export class SharedModule { }
