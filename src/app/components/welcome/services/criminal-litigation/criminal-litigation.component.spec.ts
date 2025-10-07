import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CriminalLitigationComponent } from './criminal-litigation.component';

describe('CriminalLitigationComponent', () => {
  let component: CriminalLitigationComponent;
  let fixture: ComponentFixture<CriminalLitigationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CriminalLitigationComponent]
    });
    fixture = TestBed.createComponent(CriminalLitigationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
