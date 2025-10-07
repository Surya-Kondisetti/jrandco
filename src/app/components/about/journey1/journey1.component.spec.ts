import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Journey1Component } from './journey1.component';

describe('Journey1Component', () => {
  let component: Journey1Component;
  let fixture: ComponentFixture<Journey1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Journey1Component]
    });
    fixture = TestBed.createComponent(Journey1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
