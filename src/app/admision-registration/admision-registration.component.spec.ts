import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmisionRegistrationComponent } from './admision-registration.component';

describe('AdmisionRegistrationComponent', () => {
  let component: AdmisionRegistrationComponent;
  let fixture: ComponentFixture<AdmisionRegistrationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdmisionRegistrationComponent]
    });
    fixture = TestBed.createComponent(AdmisionRegistrationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
