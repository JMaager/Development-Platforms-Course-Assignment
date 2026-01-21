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

export interface Article {
  id: number;
  title: string;
  body: string;
  category: string;
  submitted_by: number;
  created_at: Date;
}

export interface ArticleSubmission {
  title: string;
  body: string;
  category: string;
}
