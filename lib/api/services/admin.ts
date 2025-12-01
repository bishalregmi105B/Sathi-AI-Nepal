import apiClient from '../client'
import type { SubscriptionPackage, AdminUser, SystemStats, APIResponse } from '@/types/api'

export const adminService = {
    // Package Management
    async getAllPackages(): Promise<APIResponse<SubscriptionPackage[]>> {
        const response = await apiClient.get('/api/admin/packages')
        return response.data
    },

    async createPackage(data: Partial<SubscriptionPackage>): Promise<APIResponse<{ package_id: number; name: string }>> {
        const response = await apiClient.post('/api/admin/packages', data)
        return response.data
    },

    async updatePackage(packageId: number, data: Partial<SubscriptionPackage>): Promise<APIResponse<null>> {
        const response = await apiClient.put(`/api/admin/packages/${packageId}`, data)
        return response.data
    },

    async deletePackage(packageId: number): Promise<APIResponse<null>> {
        const response = await apiClient.delete(`/api/admin/packages/${packageId}`)
        return response.data
    },

    // User Management
    async getUsers(page: number = 1, perPage: number = 50): Promise<APIResponse<{ users: AdminUser[]; pagination: any }>> {
        const response = await apiClient.get(`/api/admin/users?page=${page}&per_page=${perPage}`)
        return response.data
    },

    async adjustUserCredits(userId: number, amount: number, description: string): Promise<APIResponse<any>> {
        const response = await apiClient.post(`/api/admin/users/${userId}/credits`, {
            amount,
            description,
        })
        return response.data
    },

    // Analytics
    async getSystemStats(): Promise<APIResponse<SystemStats>> {
        const response = await apiClient.get('/api/admin/usage')
        return response.data
    },
}
