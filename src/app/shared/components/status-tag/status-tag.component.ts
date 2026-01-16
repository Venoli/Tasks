import { Component, Input } from '@angular/core';
import { TaskStatus } from '../../../core/models/task-status.enum';

@Component({
  selector: 'app-status-tag',
  templateUrl: './status-tag.component.html',
  styleUrl: './status-tag.component.scss'
})
export class StatusTagComponent {
  @Input() status?: TaskStatus;

  get getClass(): string {
    switch (this.status) {
      case TaskStatus.Done:
        return 'status-done';
      case TaskStatus.InProgress:
        return 'status-in-progress';
      case TaskStatus.Pending:
        return 'status-pending';
      default:
        return 'status-pending';
    }
  }
}
