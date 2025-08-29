import { TestBed } from '@angular/core/testing';

import { AdmisionRegistrationService } from './admision-registration.service';

describe('AdmisionRegistrationService', () => {
  let service: AdmisionRegistrationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AdmisionRegistrationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
