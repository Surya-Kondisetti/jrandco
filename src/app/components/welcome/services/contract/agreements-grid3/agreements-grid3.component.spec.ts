import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgreementsGrid3Component } from './agreements-grid3.component';

describe('AgreementsGrid3Component', () => {
  let component: AgreementsGrid3Component;
  let fixture: ComponentFixture<AgreementsGrid3Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AgreementsGrid3Component]
    });
    fixture = TestBed.createComponent(AgreementsGrid3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
