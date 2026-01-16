import { Component, computed, Input, OnInit, signal } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MockTaskApiService } from '../../core/services/mock-task-api.service';
import { Task } from '../../core/models/task.model';
import { TaskStatus } from '../../core/models/task-status.enum';

@Component({
  selector: 'app-task-upsert',
  templateUrl: './task-upsert.component.html',
  styleUrls: ['./task-upsert.component.scss']
})

export class TaskUpsertComponent implements OnInit {
  public data = {
    taskId: 0 as number,
    tasks: [] as Task[]
  };
  TaskStatus = TaskStatus;
 
  taskForm = new FormGroup({
    title: new FormControl('', Validators.required),
    description: new FormControl(''),
    status: new FormControl('pending', Validators.required)
  });
  task = computed<Task | undefined>(() => {
    return this.data.taskId ? this.data.tasks.find(t => t.id === this.data.taskId) : undefined;
  });
  pageTitle = signal(''); 

  constructor(private taskService: MockTaskApiService, 
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.data.taskId = Number(this.route.snapshot.paramMap.get('id'));
    this.data.tasks = this.taskService.getTasks();
  }

  ngOnInit(): void {
    if (this.data.taskId) {
      // Update
      const t = this.task();
      if (t) {
        this.taskForm.patchValue({
          title: t.title,
          description: t.description,
          status: t.status
        });
      }
      this.pageTitle.set('Edit Task');
    } else {
      // Insert
      this.pageTitle.set('Add Task');
    }
  }

  save(): void {
    if (this.taskForm.invalid) return;

    const formValue = this.taskForm.value as Task;
    if (this.data.taskId) {
      this.taskService.updateTask(this.data.taskId, formValue);
    } else {
      this.taskService.addTask(formValue);
    }

    this.router.navigate(['/tasks']);
  }

  cancel(): void {
    this.router.navigate(['/tasks']);
  }
}

