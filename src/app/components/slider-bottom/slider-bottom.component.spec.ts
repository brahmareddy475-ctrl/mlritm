import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SliderBottomComponent } from './slider-bottom.component';

describe('SliderBottomComponent', () => {
  let component: SliderBottomComponent;
  let fixture: ComponentFixture<SliderBottomComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SliderBottomComponent]
    });
    fixture = TestBed.createComponent(SliderBottomComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
