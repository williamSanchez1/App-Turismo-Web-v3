import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoticiasmodalComponent } from './noticiasmodal.component';

describe('NoticiasmodalComponent', () => {
  let component: NoticiasmodalComponent;
  let fixture: ComponentFixture<NoticiasmodalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoticiasmodalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NoticiasmodalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
