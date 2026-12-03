import http from "../asyncWrapper"
import { UserRegisterData } from "@/types/user/authTypes"

export const createUser = (data: UserRegisterData) => {
    return http('POST', '/register', data);
}

export const login = (data: UserRegisterData) => {
    return http('POST', '/login', data);
}