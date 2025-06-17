import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SolreseniasComponent } from './solresenias.component';

describe('SolreseniasComponent', () => {
  let component: SolreseniasComponent;
  let fixture: ComponentFixture<SolreseniasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SolreseniasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SolreseniasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
