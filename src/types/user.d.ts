export interface UserType {
  name?: string;
  email?: string;
  age?: number;
  weight?: Weight;
  height?: Height;
  gender?: string;
  profilePicture?: string;
  expertise?: string[];
  otherExpertise?: string;
  certificate?: string[];
  taxationForms?: string[];
  allowChats?: boolean;
  bankDetails?: BankDetails;
}

export interface Weight {
  value?: number;
  unit?: string;
}

export interface Height {
  value?: number;
  unit?: string;
}

export interface BankDetails {
  bankName?: string;
  accountNumber?: string;
  accountTitle?: string;
  accountType?: string;
}

export interface QuestionnaireType {
  goals: string[];
  otherGoal: string;
  customQuestionAnswers: string[];
  customOtherText: string;
  medicalIssues: string[];
  medicalOther: string;
  fitnessLevel: string;
}
