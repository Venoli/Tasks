import { Component, computed, effect } from '@angular/core';
import { signal } from '@angular/core';
import { Task } from '../../core/models/task.model';
import { MockTaskApiService } from '../../core/services/mock-task-api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss']
})
export class TaskListComponent {
  PAGE_SIZE = 3;
  public data = {
    searchQuery: signal(''),
    tasks: signal<Task[]>([]),
    sortField: signal('title'),
    currentPage: signal(1),
  };

  // to get the filtered and sorted tasks
  filteredTasks = computed(() => {
    let result = this.data.tasks();
    const query = this.data.searchQuery();
    if (query) result = result.filter(t => t.title.toLowerCase().includes(query.toLowerCase()));
    
    const sort = this.data.sortField();
    switch (sort) {
      case 'title':
        result = [...result].sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'id':
        result = [...result].sort((a, b) => a.id - b.id);
        break;
      case 'createdDate':
        result = [...result].sort(
          (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
        break;
      default:
        break;
    }
    return result;
  });

  totalPages = computed(() => Math.ceil(this.filteredTasks().length / this.PAGE_SIZE));
  pages = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i + 1));

  // to get the tasks for the current page
  pagedTasks = computed(() => {
    const start = (this.data.currentPage() - 1) * this.PAGE_SIZE;
    return this.filteredTasks().slice(start, start + this.PAGE_SIZE);
  });

  constructor(
    private taskService: MockTaskApiService,
    private router: Router
  ) {
    this.data.tasks.set(this.taskService.getTasks());
    effect(() => {
      this.filteredTasks();
      this.pagedTasks();
      this.totalPages();
    });
  }

  onSearchChange(query: string) {
    this.data.searchQuery.set(query);
    this.data.currentPage.set(1);
  }

  goToDetail(taskId: number) {
    this.router.navigate(['/tasks', taskId]);
  }

  addTask() {
    this.router.navigate(['/tasks/new']);
  }

  onSortChange(field: string) {
    this.data.sortField.set(field);
    this.data.currentPage.set(1);
  }

  onPageChange(page: number) {
    this.data.currentPage.set(page);
  }
}
