import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NonNullableFormBuilder, Validators } from '@angular/forms';
import { InputComponent } from '../../../../components/atoms/input/input.component';
import { ButtonComponent } from '../../../../components/atoms/button/button.component';
import { RegisterService } from '../../../../services/auth/register.service';

@Component({
  selector: 'app-contact-data-step',
  imports: [
    InputComponent,
    ButtonComponent
  ],
  templateUrl: './contact-data-step.component.html',
  styleUrl: './contact-data-step.component.scss',
})
export class ContactDataStepComponent {

  @Input() currentStep!: number;
  @Output() next = new EventEmitter<void>();
  @Output() back = new EventEmitter<void>();

  constructor(private fb: NonNullableFormBuilder, private registerService: RegisterService) {}

  contactDataForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    prefix: ['', [Validators.required, Validators.pattern(/^\+\d{1,4}$/)]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9]{9}$/)]]
  });

   ngOnInit(): void {

    const data = this.registerService.getContactData();

    if (data) {
      this.contactDataForm.patchValue(data);
    }

  }

  continue() {

    this.contactDataForm.markAllAsTouched();

    if(this.contactDataForm.invalid) {
      return;
    }

    this.registerService.setContactData(
      this.contactDataForm.getRawValue()
    );

    this.next.emit();
  }

  previous(){
    this.back.emit();
  }
}