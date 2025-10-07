import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeneralLegalComponent } from './general-legal.component';

describe('GeneralLegalComponent', () => {
  let component: GeneralLegalComponent;
  let fixture: ComponentFixture<GeneralLegalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GeneralLegalComponent]
    });
    fixture = TestBed.createComponent(GeneralLegalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
