import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategorlesComponent } from './categorles.component';

describe('CategorlesComponent', () => {
  let component: CategorlesComponent;
  let fixture: ComponentFixture<CategorlesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategorlesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CategorlesComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
