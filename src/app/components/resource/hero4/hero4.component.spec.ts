import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Hero4Component } from './hero4.component';

describe('Hero4Component', () => {
  let component: Hero4Component;
  let fixture: ComponentFixture<Hero4Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Hero4Component]
    });
    fixture = TestBed.createComponent(Hero4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
