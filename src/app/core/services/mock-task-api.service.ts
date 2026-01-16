import { Injectable, signal, Signal, WritableSignal } from '@angular/core';
import { Task } from '../models/task.model';
import { TaskStatus } from '../models/task-status.enum';

@Injectable({
  providedIn: 'root'
})
export class MockTaskApiService {
  private tasks: Task[] = [
    {
      id: 1,
      title: 'Read articles',
      description: 'Complete reading article A, B, and C',
      status: TaskStatus.Pending,
      createdAt: new Date('2026-01-14T11:45:00')
    },
    {
      id: 2,
      title: 'Do homework',
      description: 'Maths, Science, and History assignments',
      status: TaskStatus.InProgress,
      createdAt: new Date('2026-01-10T11:45:00')
    },
    {
      id: 3,
      title: 'Exercise',
      description: 'legs and cardio workout at the gym',
      status: TaskStatus.Done,
      createdAt: new Date('2026-01-11T11:45:00')
    }
  ];

  tasksSignal: WritableSignal<Task[]> = signal<Task[]>([]);

  constructor() {
    this.loadTasks();
  }


  private loadTasks() {
    const saved = localStorage.getItem('tasks');
    if (saved) {
      this.tasks = JSON.parse(saved);
    } else {
      // First load: store mock data in cache
      localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }
    this.tasksSignal.set(this.tasks);
  }

  private saveToCache() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
    this.tasksSignal.set(this.tasks);
  }

  getTasks(): Task[] {
    return this.tasksSignal();
  }

  searchTasks(query: string) {
    const filtered = this.tasks.filter(t => t.title.toLowerCase().includes(query.toLowerCase()));
    this.tasksSignal.set(filtered);
  }

  addTask(task: Task) {
    task.id = this.tasks.length ?  Math.max(...this.tasks.map(t => t.id)) + 1 : 1; // maximum id + 1 for the new id
    task.createdAt = new Date();
    this.tasks.push(task);
    this.saveToCache();
  }

  updateTask(taskId: number, task: Task) {
    const index = this.tasks.findIndex(t => t.id === taskId);
    if (index !== -1) {
      this.tasks[index].title = task.title;
      this.tasks[index].status = task.status;
      this.tasks[index].description = task.description;
      this.saveToCache();
    }
  }

  deleteTask(id: number) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.saveToCache();
  }
}
