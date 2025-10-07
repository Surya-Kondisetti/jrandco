import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommunityImpact1Component } from './community-impact1.component';

describe('CommunityImpact1Component', () => {
  let component: CommunityImpact1Component;
  let fixture: ComponentFixture<CommunityImpact1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CommunityImpact1Component]
    });
    fixture = TestBed.createComponent(CommunityImpact1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
