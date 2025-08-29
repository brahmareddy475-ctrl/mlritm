import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CampusEventsCalendarComponent } from './campus-events-calendar.component';

describe('CampusEventsCalendarComponent', () => {
  let component: CampusEventsCalendarComponent;
  let fixture: ComponentFixture<CampusEventsCalendarComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CampusEventsCalendarComponent]
    });
    fixture = TestBed.createComponent(CampusEventsCalendarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
