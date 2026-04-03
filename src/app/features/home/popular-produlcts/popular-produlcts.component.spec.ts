import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopularProdulctsComponent } from './popular-produlcts.component';

describe('PopularProdulctsComponent', () => {
  let component: PopularProdulctsComponent;
  let fixture: ComponentFixture<PopularProdulctsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PopularProdulctsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PopularProdulctsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
