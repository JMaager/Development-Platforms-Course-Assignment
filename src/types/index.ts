export interface User {
  id: number;
  email: string;
  password_hash: string;
  created_at: Date;
}

export interface UserRegistration {
  email: string;
  password: string;
}

export interface UserLogin {
  email: string;
  password: string;
}

export interface JWTPayload {
  userId: number;
  email: string;
}
