import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoticiamodaleComponent } from './noticiamodale.component';

describe('NoticiamodaleComponent', () => {
  let component: NoticiamodaleComponent;
  let fixture: ComponentFixture<NoticiamodaleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoticiamodaleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NoticiamodaleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
