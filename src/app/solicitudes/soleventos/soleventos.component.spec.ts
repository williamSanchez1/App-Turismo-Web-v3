import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoleventosComponent } from './soleventos.component';

describe('SoleventosComponent', () => {
  let component: SoleventosComponent;
  let fixture: ComponentFixture<SoleventosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SoleventosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SoleventosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
