import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Leadership1Component } from './leadership1.component';

describe('Leadership1Component', () => {
  let component: Leadership1Component;
  let fixture: ComponentFixture<Leadership1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Leadership1Component]
    });
    fixture = TestBed.createComponent(Leadership1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
