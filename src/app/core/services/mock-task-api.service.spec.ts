import { TestBed } from '@angular/core/testing';

import { MockTaskApiService } from './mock-task-api.service';

describe('MockTaskApiService', () => {
  let service: MockTaskApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MockTaskApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
