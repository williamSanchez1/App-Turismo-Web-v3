import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotificaciontComponent } from './notificaciont.component';

describe('NotificaciontComponent', () => {
  let component: NotificaciontComponent;
  let fixture: ComponentFixture<NotificaciontComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotificaciontComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NotificaciontComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
