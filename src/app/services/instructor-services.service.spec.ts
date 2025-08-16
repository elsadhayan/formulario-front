import { TestBed } from '@angular/core/testing';

import { InstructorServicesService } from './instructor-services.service';

describe('InstructorServicesService', () => {
  let service: InstructorServicesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(InstructorServicesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
