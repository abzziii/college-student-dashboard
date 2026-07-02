import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeepayComponent } from './feepay.component';

describe('FeepayComponent', () => {
  let component: FeepayComponent;
  let fixture: ComponentFixture<FeepayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeepayComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeepayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
