import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CriminalOpinionsReportsComponent } from './criminal-opinions-reports.component';

describe('CriminalOpinionsReportsComponent', () => {
  let component: CriminalOpinionsReportsComponent;
  let fixture: ComponentFixture<CriminalOpinionsReportsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CriminalOpinionsReportsComponent]
    });
    fixture = TestBed.createComponent(CriminalOpinionsReportsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
