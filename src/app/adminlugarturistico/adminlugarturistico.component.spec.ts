import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminlugarturisticoComponent } from './adminlugarturistico.component';

describe('AdminlugarturisticoComponent', () => {
  let component: AdminlugarturisticoComponent;
  let fixture: ComponentFixture<AdminlugarturisticoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminlugarturisticoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminlugarturisticoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
