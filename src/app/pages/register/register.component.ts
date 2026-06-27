import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { PersonalDataStepComponent } from "./components/personal-data-step/personal-data-step.component";
import { ContactDataStepComponent } from './components/contact-data-step/contact-data-step.component';
import { LegalBasesStepComponent } from './components/legal-bases-step/legal-bases-step.component';

@Component({
  selector: 'app-register',
  imports: [
    TranslateModule,
    PersonalDataStepComponent,
    ContactDataStepComponent,
    LegalBasesStepComponent
],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {

  currentStep = 1;

  next() {
    this.currentStep++;
  }

  previous() {
    this.currentStep--;
  }

}
