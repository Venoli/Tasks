import { signal, computed, inject, Injectable } from '@angular/core';
import { Task } from '../core/models/task.model';
import { MockTaskApiService } from '../core/services/mock-task-api.service';

@Injectable({ providedIn: 'root' })
export class TaskStore {
  private api = inject(MockTaskApiService);

  private _tasks = signal<Task[]>([]); 
  private _search = signal('');
  private _sort = signal<'title' | 'date'>('date');

  tasks = this._tasks.asReadonly();
  search = this._search.asReadonly();
  sort = this._sort.asReadonly();

  filteredTasks = computed(() => {
    let list = this._tasks();

    if (this._search()) {
      list = list.filter(t =>
        t.title.toLowerCase().includes(this._search().toLowerCase())
      );
    }

    return [...list].sort((a, b) =>
      this._sort() === 'title'
        ? a.title.localeCompare(b.title)
        : b.createdAt.getTime() - a.createdAt.getTime()
    );
  });

  load() {
    this._tasks.set(this.api.getTasks());
  }

  add(task: Task) {
    this._tasks.update(t => [...t, task]);
  }

  update(task: Task) {
    this._tasks.update(t => t.map(x => x.id === task.id ? task : x));
  }

  delete(id: number) {
    this._tasks.update(t => t.filter(x => x.id !== id));
  }

  setSearch(v: string) {
    this._search.set(v);
  }

  setSort(v: 'title' | 'date') {
    this._sort.set(v);
  }
}
