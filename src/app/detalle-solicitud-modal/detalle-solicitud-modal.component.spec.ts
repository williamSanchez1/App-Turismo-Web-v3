import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetalleSolicitudModalComponent } from './detalle-solicitud-modal.component';

describe('DetalleSolicitudModalComponent', () => {
  let component: DetalleSolicitudModalComponent;
  let fixture: ComponentFixture<DetalleSolicitudModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalleSolicitudModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetalleSolicitudModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
