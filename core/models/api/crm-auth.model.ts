export interface CrmSignInRequest {
  email: string;
  password: string;
  remember?: boolean;
}

export interface CrmSignInResult {
  _id: string;
  token: string;
  email: string;
  name: string;
  surname: string;
  role: string;
}
