export interface User {
  email: string;
  username: string;
  password?: string;
  role: 'USER' | 'ADMIN';
}

export interface AuthenticationResponse {
  token: string;
}
