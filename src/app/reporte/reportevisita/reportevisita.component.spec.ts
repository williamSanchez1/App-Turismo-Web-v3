import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportevisitaComponent } from './reportevisita.component';

describe('ReportevisitaComponent', () => {
  let component: ReportevisitaComponent;
  let fixture: ComponentFixture<ReportevisitaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportevisitaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportevisitaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
