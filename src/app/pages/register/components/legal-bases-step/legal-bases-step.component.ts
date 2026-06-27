import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ButtonComponent } from '../../../../components/atoms/button/button.component';
import { CheckboxComponent } from '../../../../components/atoms/checkbox/checkbox.component';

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

  constructor(private fb: FormBuilder) {}

  legalBasesForm = this.fb.group({
    legalBases: [false, Validators.requiredTrue],
    privacyPolicy: [false, Validators.requiredTrue],
  });

  continue() {

    this.legalBasesForm.markAllAsTouched();

    if (this.legalBasesForm.invalid) {
      return;
    }

    this.next.emit();
  }

  previous(){
    this.back.emit();
  }
}