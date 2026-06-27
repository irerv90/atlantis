import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NonNullableFormBuilder, Validators } from '@angular/forms';
import { ButtonComponent } from '../../../../components/atoms/button/button.component';
import { CheckboxComponent } from '../../../../components/atoms/checkbox/checkbox.component';
import { RegisterService } from '../../../../services/auth/register.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-legal-bases-step',
  imports: [
    ButtonComponent,
    CheckboxComponent
  ],
  templateUrl: './legal-bases-step.component.html',
  styleUrl: './legal-bases-step.component.scss',
})
export class LegalBasesStepComponent {

  @Input() currentStep!: number;
  @Output() next = new EventEmitter<void>();
  @Output() back = new EventEmitter<void>();
  @Output() clear = new EventEmitter<void>();

  constructor(private fb: NonNullableFormBuilder, private registerService: RegisterService, private router : Router) {}

  legalBasesForm = this.fb.group({
    legalBases: [false, Validators.requiredTrue],
    privacyPolicy: [false, Validators.requiredTrue],
  });

  ngOnInit(): void {

    const data = this.registerService.getLegalBases();

    if (data) {
      this.legalBasesForm.patchValue(data);
    }

  }

  continue() {

    this.legalBasesForm.markAllAsTouched();

    if (this.legalBasesForm.invalid) {
      return;
    }

    this.registerService.setLegalBases(
      this.legalBasesForm.getRawValue()
    );
    this.clear.emit();
    this.router.navigate(['/es/success-registration']);
  }

  previous(){
    this.back.emit();
  }
}