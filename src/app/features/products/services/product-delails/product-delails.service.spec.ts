import { TestBed } from '@angular/core/testing';

import { ProductDelailsService } from './product-delails.service';

describe('ProductDelailsService', () => {
  let service: ProductDelailsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductDelailsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
