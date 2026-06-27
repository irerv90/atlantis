import { Component, EventEmitter, Input, Output } from '@angular/core';
import { InputComponent } from '../../../../components/atoms/input/input.component';
import { FormBuilder, Validators } from '@angular/forms';
import { ButtonComponent } from '../../../../components/atoms/button/button.component';
import { Location } from '@angular/common';

@Component({
  selector: 'app-personal-data-step',
  imports: [
    InputComponent,
    ButtonComponent
  ],
  templateUrl: './personal-data-step.component.html',
  styleUrl: './personal-data-step.component.scss',
})
export class PersonalDataStepComponent {

  @Input() currentStep!: number;
  @Output() next = new EventEmitter<void>();

  constructor(private fb: FormBuilder, private location: Location) {}

  personalDataForm = this.fb.group({
    name: ['', Validators.required],
    surname: ['', Validators.required]
  });

  goBack(): void {
    this.location.back();
  }

  continue() {

    this.personalDataForm.markAllAsTouched();

    if(this.personalDataForm.invalid) {
      return;
    }

    this.next.emit();
  }
}
