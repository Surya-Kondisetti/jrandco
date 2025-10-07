import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Hero7Component } from './hero7.component';

describe('Hero7Component', () => {
  let component: Hero7Component;
  let fixture: ComponentFixture<Hero7Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Hero7Component]
    });
    fixture = TestBed.createComponent(Hero7Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
