import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttorneyProfilesComponent } from './attorney-profiles.component';

describe('AttorneyProfilesComponent', () => {
  let component: AttorneyProfilesComponent;
  let fixture: ComponentFixture<AttorneyProfilesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AttorneyProfilesComponent]
    });
    fixture = TestBed.createComponent(AttorneyProfilesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
