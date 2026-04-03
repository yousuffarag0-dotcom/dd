import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainSlidComponent } from './main-slid.component';

describe('MainSlidComponent', () => {
  let component: MainSlidComponent;
  let fixture: ComponentFixture<MainSlidComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainSlidComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainSlidComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
