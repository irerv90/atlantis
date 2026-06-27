import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { InputComponent } from '../../../../components/atoms/input/input.component';
import { ButtonComponent } from '../../../../components/atoms/button/button.component';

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

  constructor(private fb: FormBuilder) {}

  contactDataForm = this.fb.group({
    email: ['', Validators.required],
    prefix: ['', Validators.required],
    phone: ['', Validators.required]
  });

  continue() {

    this.contactDataForm.markAllAsTouched();

    if(this.contactDataForm.invalid) {
      console.log(this.contactDataForm.errors);
      return;
    }

    this.next.emit();
  }

  previous(){
    this.back.emit();
  }
}