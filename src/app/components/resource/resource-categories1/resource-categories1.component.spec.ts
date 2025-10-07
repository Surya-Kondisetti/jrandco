import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResourceCategories1Component } from './resource-categories1.component';

describe('ResourceCategories1Component', () => {
  let component: ResourceCategories1Component;
  let fixture: ComponentFixture<ResourceCategories1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ResourceCategories1Component]
    });
    fixture = TestBed.createComponent(ResourceCategories1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
