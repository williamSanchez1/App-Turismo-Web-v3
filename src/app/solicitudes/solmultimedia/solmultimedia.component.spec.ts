import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SolmultimediaComponent } from './solmultimedia.component';

describe('SolmultimediaComponent', () => {
  let component: SolmultimediaComponent;
  let fixture: ComponentFixture<SolmultimediaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SolmultimediaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SolmultimediaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
