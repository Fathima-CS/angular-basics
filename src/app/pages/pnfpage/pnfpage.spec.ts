import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pnfpage } from './pnfpage';

describe('Pnfpage', () => {
  let component: Pnfpage;
  let fixture: ComponentFixture<Pnfpage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pnfpage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pnfpage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
