import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Awards1Component } from './awards1.component';

describe('Awards1Component', () => {
  let component: Awards1Component;
  let fixture: ComponentFixture<Awards1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Awards1Component]
    });
    fixture = TestBed.createComponent(Awards1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
