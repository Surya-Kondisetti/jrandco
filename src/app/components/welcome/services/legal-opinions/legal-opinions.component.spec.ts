import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LegalOpinionsComponent } from './legal-opinions.component';

describe('LegalOpinionsComponent', () => {
  let component: LegalOpinionsComponent;
  let fixture: ComponentFixture<LegalOpinionsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LegalOpinionsComponent]
    });
    fixture = TestBed.createComponent(LegalOpinionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
