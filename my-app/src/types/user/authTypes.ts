export interface UserAuthData {
  email: string
  password: string
}

export interface AuthenticatedUser {
  email: string
}

export interface AuthResponse {
  message: string
  token: string
  user: AuthenticatedUser
}