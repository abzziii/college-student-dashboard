import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SintroComponent } from './sintro.component';

describe('SintroComponent', () => {
  let component: SintroComponent;
  let fixture: ComponentFixture<SintroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SintroComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SintroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
