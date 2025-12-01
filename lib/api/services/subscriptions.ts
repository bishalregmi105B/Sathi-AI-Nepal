import apiClient from '../client'
import type { SubscriptionPackage, APIResponse } from '@/types/api'

export const subscriptionsService = {
    async getPackages(): Promise<APIResponse<SubscriptionPackage[]>> {
        const response = await apiClient.get('/api/subscriptions/packages')
        return response.data
    },

    async subscribe(packageId: number): Promise<APIResponse<any>> {
        const response = await apiClient.post('/api/subscriptions/subscribe', {
            package_id: packageId,
        })
        return response.data
    },
}
