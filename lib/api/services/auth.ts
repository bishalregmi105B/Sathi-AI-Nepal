import apiClient from '../client'
import type { LoginRequest, RegisterRequest, AuthResponse, User, APIResponse } from '@/types/api'

export const authService = {
    async register(data: RegisterRequest): Promise<AuthResponse> {
        const response = await apiClient.post<AuthResponse>('/api/auth/register', data)
        return response.data
    },

    async login(data: LoginRequest): Promise<AuthResponse> {
        const response = await apiClient.post<AuthResponse>('/api/auth/login', data)
        return response.data
    },

    async getMe(): Promise<APIResponse<User>> {
        const response = await apiClient.get<APIResponse<User>>('/api/auth/me')
        return response.data
    },

    async logout(): Promise<void> {
        // Clear local storage
        localStorage.removeItem('access_token')
        localStorage.removeItem('user')
    },
}
