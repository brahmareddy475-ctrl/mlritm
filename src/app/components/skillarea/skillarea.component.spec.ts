import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkillareaComponent } from './skillarea.component';

describe('SkillareaComponent', () => {
  let component: SkillareaComponent;
  let fixture: ComponentFixture<SkillareaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SkillareaComponent]
    });
    fixture = TestBed.createComponent(SkillareaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
