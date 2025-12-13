import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TemplatForms } from './templat-forms';

describe('TemplatForms', () => {
  let component: TemplatForms;
  let fixture: ComponentFixture<TemplatForms>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplatForms]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TemplatForms);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
