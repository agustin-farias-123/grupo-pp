import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbountUs } from './abount-us';

describe('AbountUs', () => {
  let component: AbountUs;
  let fixture: ComponentFixture<AbountUs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AbountUs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AbountUs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
