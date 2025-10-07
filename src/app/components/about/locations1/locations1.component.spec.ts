import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Locations1Component } from './locations1.component';

describe('Locations1Component', () => {
  let component: Locations1Component;
  let fixture: ComponentFixture<Locations1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Locations1Component]
    });
    fixture = TestBed.createComponent(Locations1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
