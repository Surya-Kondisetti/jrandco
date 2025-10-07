import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceComparisonComponent } from './service-comparison.component';

describe('ServiceComparisonComponent', () => {
  let component: ServiceComparisonComponent;
  let fixture: ComponentFixture<ServiceComparisonComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ServiceComparisonComponent]
    });
    fixture = TestBed.createComponent(ServiceComparisonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
