import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MissionValues1Component } from './mission-values1.component';

describe('MissionValues1Component', () => {
  let component: MissionValues1Component;
  let fixture: ComponentFixture<MissionValues1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MissionValues1Component]
    });
    fixture = TestBed.createComponent(MissionValues1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
