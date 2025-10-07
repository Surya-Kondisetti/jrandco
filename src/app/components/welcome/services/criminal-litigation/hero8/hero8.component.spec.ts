import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Hero8Component } from './hero8.component';

describe('Hero8Component', () => {
  let component: Hero8Component;
  let fixture: ComponentFixture<Hero8Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Hero8Component]
    });
    fixture = TestBed.createComponent(Hero8Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
