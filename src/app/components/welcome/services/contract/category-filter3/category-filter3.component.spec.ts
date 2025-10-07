import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoryFilter3Component } from './category-filter3.component';

describe('CategoryFilter3Component', () => {
  let component: CategoryFilter3Component;
  let fixture: ComponentFixture<CategoryFilter3Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CategoryFilter3Component]
    });
    fixture = TestBed.createComponent(CategoryFilter3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
