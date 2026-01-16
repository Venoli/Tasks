import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../../../core/models/task.model';
import { TaskStatus } from '../../../core/models/task-status.enum';

@Component({
  selector: 'app-task-card',
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.scss'
})
export class TaskCardComponent {
  @Input() task?: Task ;
  @Output() detail = new EventEmitter<number>();

  onDetailClick() {
      this.detail.emit(this.task?.id);
  }
}
