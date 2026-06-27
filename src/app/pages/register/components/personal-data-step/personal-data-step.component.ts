import { Component, EventEmitter, Input, Output } from '@angular/core';
import { InputComponent } from '../../../../components/atoms/input/input.component';
import { NonNullableFormBuilder, Validators } from '@angular/forms';
import { ButtonComponent } from '../../../../components/atoms/button/button.component';
import { Location } from '@angular/common';
import { RegisterService } from '../../../../services/auth/register.service';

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

  constructor(private fb: NonNullableFormBuilder, private location: Location, private registerService: RegisterService) {}

  personalDataForm = this.fb.group({
    name: ['', Validators.required],
    surname: ['', Validators.required]
  });

   ngOnInit(): void {

    const data = this.registerService.getPersonalData();

    if (data) {
      this.personalDataForm.patchValue(data);
    }

  }

  goBack(): void {
    this.location.back();
  }

  continue() {

    this.personalDataForm.markAllAsTouched();

    if(this.personalDataForm.invalid) {
      return;
    }

    this.registerService.setPersonalData(
      this.personalDataForm.getRawValue()
    );

    this.next.emit();
  }
}
