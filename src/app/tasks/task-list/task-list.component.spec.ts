import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskListComponent } from './task-list.component';
import { MockTaskApiService } from '../../core/services/mock-task-api.service';
import { Router } from '@angular/router';
import { TaskStatus } from '../../core/models/task-status.enum';
import { SharedModule } from '../../shared/shared.module';

describe('TaskListComponent', () => {
  let component: TaskListComponent;
  let fixture: ComponentFixture<TaskListComponent>;
  let mockTaskService: jasmine.SpyObj<MockTaskApiService>;
  let routerSpy: jasmine.SpyObj<Router>;

  const mockTasks = [
    { id: 1, title: 'Task A', description: '', status: TaskStatus.Pending, createdAt: new Date() },
    { id: 2, title: 'Task B', description: '', status: TaskStatus.Done, createdAt: new Date() },
    { id: 3, title: 'Task C', description: '', status: TaskStatus.InProgress, createdAt: new Date() }
  ];

  beforeEach(async () => {
    mockTaskService = jasmine.createSpyObj('MockTaskApiService', ['getTasks']);
    mockTaskService.getTasks.and.returnValue(mockTasks);

    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      declarations: [TaskListComponent],
      imports: [SharedModule],
      providers: [
        { provide: MockTaskApiService, useValue: mockTaskService },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should filter tasks by search query', () => {
    component.onSearchChange('Task B');
    expect(component.filteredTasks().length).toBe(1);
    expect(component.filteredTasks()[0].title).toBe('Task B');
  });

  it('should sort tasks by id', () => {
    component.onSortChange('id');
    const sorted = component.filteredTasks();
    expect(sorted[0].id).toBe(1);
    expect(sorted[sorted.length - 1].id).toBe(3);
  });

  it('should calculate total pages correctly', () => {
    component.PAGE_SIZE = 3;
    expect(component.totalPages()).toBe(Math.ceil(mockTasks.length / 3));
  });
 
});
