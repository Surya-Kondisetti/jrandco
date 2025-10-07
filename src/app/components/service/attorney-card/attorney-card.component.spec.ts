import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttorneyCardComponent } from './attorney-card.component';

describe('AttorneyCardComponent', () => {
  let component: AttorneyCardComponent;
  let fixture: ComponentFixture<AttorneyCardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AttorneyCardComponent]
    });
    fixture = TestBed.createComponent(AttorneyCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
