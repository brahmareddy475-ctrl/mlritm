import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExamsectionComponent } from './examsection.component';

describe('ExamsectionComponent', () => {
  let component: ExamsectionComponent;
  let fixture: ComponentFixture<ExamsectionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ExamsectionComponent]
    });
    fixture = TestBed.createComponent(ExamsectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
