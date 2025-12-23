import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Kittens } from './kittens';

describe('Kittens', () => {
  let component: Kittens;
  let fixture: ComponentFixture<Kittens>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Kittens]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Kittens);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
