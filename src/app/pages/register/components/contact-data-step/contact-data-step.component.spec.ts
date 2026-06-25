import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactDataStepComponent } from './contact-data-step.component';

describe('ContactDataStepComponent', () => {
  let component: ContactDataStepComponent;
  let fixture: ComponentFixture<ContactDataStepComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactDataStepComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactDataStepComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
