import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaginationComponent } from './pagination.component';
import { By } from '@angular/platform-browser';

describe('PaginationComponent', () => {
  let component: PaginationComponent;
  let fixture: ComponentFixture<PaginationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PaginationComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaginationComponent);
    component = fixture.componentInstance;
    component.pages = [1, 2, 3];
    component.currentPage = 1;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the correct number of page buttons', () => {
    const buttons = fixture.debugElement.queryAll(By.css('button'));
    expect(buttons.length).toBe(5);
  });

  it('should highlight the active page', () => {
    const pageButton = fixture.debugElement.queryAll(By.css('button'))[1]; // page 1
    expect(pageButton.classes['active']).toBeTrue();
  });

  it('should disable prev button on first page', () => {
    const prevButton = fixture.debugElement.queryAll(By.css('button'))[0];
    expect(prevButton.nativeElement.disabled).toBeTrue();
  });
});
