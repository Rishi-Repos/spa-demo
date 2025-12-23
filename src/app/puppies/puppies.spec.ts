import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Puppies } from './puppies';

describe('Puppies', () => {
  let component: Puppies;
  let fixture: ComponentFixture<Puppies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Puppies]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Puppies);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
