import { Component, computed, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-pagination',
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.scss'
})

export class PaginationComponent {

  @Input() pages: number[] = [];           
  @Input() currentPage: number = 1;       
  @Output() pageChange = new EventEmitter<number>(); 

  goToPage(page: number) {
    if (page === this.currentPage) return;
    this.pageChange.emit(page);
  }

  goPrev() {
    if (this.currentPage > 1) this.pageChange.emit(this.currentPage - 1);
  }

  goNext() {
    if (this.currentPage < this.pages.length) this.pageChange.emit(this.currentPage + 1);
  }

  isActive(page: number) {
    return page === this.currentPage;
  }
}

