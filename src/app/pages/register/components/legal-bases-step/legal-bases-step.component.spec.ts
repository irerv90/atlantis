import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LegalBasesStepComponent } from './legal-bases-step.component';

describe('LegalBasesStepComponent', () => {
  let component: LegalBasesStepComponent;
  let fixture: ComponentFixture<LegalBasesStepComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LegalBasesStepComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LegalBasesStepComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
