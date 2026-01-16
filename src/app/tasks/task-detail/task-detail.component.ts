import { Component, computed, Signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MockTaskApiService } from '../../core/services/mock-task-api.service';
import { Task } from '../../core/models/task.model';

@Component({
  selector: 'app-task-detail',
  templateUrl: './task-detail.component.html',
  styleUrls: ['./task-detail.component.scss']
})
export class TaskDetailComponent {
  public data = {
    taskId: 0 as number,
    tasks: [] as Task[]
  };

  task = computed<Task | undefined>(() => {
    return this.data.tasks.find(t => t.id === this.data.taskId);
  });

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private taskService: MockTaskApiService
  ) {
    this.data.taskId = Number(this.route.snapshot.paramMap.get('id'));
    this.data.tasks = this.taskService.getTasks();
  }

  goBack() {
    this.router.navigate(['/tasks']);
  }

  editTask() {
    this.router.navigate(['/tasks', this.data.taskId, 'edit']);
  }

  deleteTask() {
    this.taskService.deleteTask(this.data.taskId);
    this.goBack();
  }
}
