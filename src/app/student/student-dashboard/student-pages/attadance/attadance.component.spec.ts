import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttadanceComponent } from './attadance.component';

describe('AttadanceComponent', () => {
  let component: AttadanceComponent;
  let fixture: ComponentFixture<AttadanceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttadanceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AttadanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
