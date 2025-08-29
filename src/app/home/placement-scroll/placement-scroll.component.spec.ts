import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlacementScrollComponent } from './placement-scroll.component';

describe('PlacementScrollComponent', () => {
  let component: PlacementScrollComponent;
  let fixture: ComponentFixture<PlacementScrollComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PlacementScrollComponent]
    });
    fixture = TestBed.createComponent(PlacementScrollComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
