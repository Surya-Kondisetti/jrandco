import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LegalOpinionsReportsComponent } from './legal-opinions-reports.component';

describe('LegalOpinionsReportsComponent', () => {
  let component: LegalOpinionsReportsComponent;
  let fixture: ComponentFixture<LegalOpinionsReportsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LegalOpinionsReportsComponent]
    });
    fixture = TestBed.createComponent(LegalOpinionsReportsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
