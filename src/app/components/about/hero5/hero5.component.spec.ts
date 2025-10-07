import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Hero5Component } from './hero5.component';

describe('Hero5Component', () => {
  let component: Hero5Component;
  let fixture: ComponentFixture<Hero5Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Hero5Component]
    });
    fixture = TestBed.createComponent(Hero5Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
