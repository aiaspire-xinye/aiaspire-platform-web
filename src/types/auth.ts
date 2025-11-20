export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
}

export enum UserRole {
  LEADERSHIP = 'LEADERSHIP',
  EMPLOYEE = 'EMPLOYEE',
}

export interface User {
  id: string;
  email: string;
  name?: string;
  role: UserRole;
  company_id: string;
  company_name: string;
  company_plan: string;
  created_at: string;
  updated_at: string;
}