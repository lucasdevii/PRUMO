import http from "@/services/asyncWrapper"
import type { AuthResponse, UserAuthData } from "@/types/user/authTypes"

export const createUser = (data: UserAuthData) => {
    return http<AuthResponse>('POST', '/register', data);
}

export const login = (data: UserAuthData) => {
    return http<AuthResponse>('POST', '/login', data);
}