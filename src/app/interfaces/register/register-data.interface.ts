import { ContactData } from "./contact-data.interface";
import { LegalBasesData } from "./legal-bases-data.interface";
import { PersonalData } from "./personal-data.interface";


export interface RegisterData {
  personalData?: PersonalData;
  contactData?: ContactData;
  legalBases?: LegalBasesData;
}