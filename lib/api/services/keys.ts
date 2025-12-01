import apiClient from '../client'
import type { APIKey, CreateAPIKeyResponse, APIResponse } from '@/types/api'

export const keysService = {
    async getApiKeys(): Promise<APIResponse<APIKey[]>> {
        const response = await apiClient.get<APIResponse<APIKey[]>>('/api/keys')
        return response.data
    },

    async createApiKey(name: string): Promise<CreateAPIKeyResponse> {
        const response = await apiClient.post<CreateAPIKeyResponse>('/api/keys', { name })
        return response.data
    },

    async deleteApiKey(keyId: number): Promise<APIResponse<null>> {
        const response = await apiClient.delete<APIResponse<null>>(`/api/keys/${keyId}`)
        return response.data
    },
}
