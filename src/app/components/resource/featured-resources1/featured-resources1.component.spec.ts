import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeaturedResources1Component } from './featured-resources1.component';

describe('FeaturedResources1Component', () => {
  let component: FeaturedResources1Component;
  let fixture: ComponentFixture<FeaturedResources1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FeaturedResources1Component]
    });
    fixture = TestBed.createComponent(FeaturedResources1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
