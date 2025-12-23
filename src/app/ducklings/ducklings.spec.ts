import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ducklings } from './ducklings';

describe('Ducklings', () => {
  let component: Ducklings;
  let fixture: ComponentFixture<Ducklings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ducklings]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ducklings);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
