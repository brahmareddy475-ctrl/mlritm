import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExaminationpageComponent } from './examinationpage.component';

describe('ExaminationpageComponent', () => {
  let component: ExaminationpageComponent;
  let fixture: ComponentFixture<ExaminationpageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ExaminationpageComponent]
    });
    fixture = TestBed.createComponent(ExaminationpageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
