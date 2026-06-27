import { Component } from '@angular/core';
import { RegisterService } from '../../services/auth/register.service';
import { RegisterData } from '../../interfaces/register/register-data.interface';

@Component({
  selector: 'app-success-registration',
  imports: [],
  templateUrl: './success-registration.component.html',
  styleUrl: './success-registration.component.scss',
})
export class SuccessRegistrationComponent {

  registerData: Partial<RegisterData>;

  constructor( private registerService: RegisterService) {
    this.registerData = this.registerService.getData();
    console.log('registerData', this.registerData);
  }

}
