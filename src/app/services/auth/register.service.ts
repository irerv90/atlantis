import {Injectable} from '@angular/core';
import { RegisterData } from '../../interfaces/register/register-data.interface';
import { PersonalData } from '../../interfaces/register/personal-data.interface';
import { ContactData } from '../../interfaces/register/contact-data.interface';
import { LegalBasesData } from '../../interfaces/register/legal-bases-data.interface';

@Injectable({
  providedIn: 'root'
})
export class RegisterService {

  private registerData: Partial<RegisterData> = {};

  setPersonalData(data: PersonalData): void {
    this.registerData.personalData = data;
  }

  getPersonalData(): PersonalData | undefined {
    return this.registerData.personalData;
  }

  setContactData(data: ContactData): void {
    this.registerData.contactData = data;
  }

  getContactData(): ContactData | undefined {
    return this.registerData.contactData;
  }

  setLegalBases(data: LegalBasesData): void {
    this.registerData.legalBases = data;
  }

  getLegalBases(): LegalBasesData | undefined {
    return this.registerData.legalBases;
  }

  getData(): Partial<RegisterData> {
    return this.registerData;
  }

  clear(): void {
    this.registerData = {};
  }
}