import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyinstituteComponent } from './myinstitute.component';

describe('MyinstituteComponent', () => {
  let component: MyinstituteComponent;
  let fixture: ComponentFixture<MyinstituteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyinstituteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyinstituteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
