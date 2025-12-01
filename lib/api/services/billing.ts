import apiClient from '../client'
import type { UsageStats, Transaction, APIResponse } from '@/types/api'

export const billingService = {
    async getBalance(): Promise<APIResponse<{ credits_balance: number; currency: string; subscription_tier: string }>> {
        const response = await apiClient.get('/api/balance')
        return response.data
    },

    async getUsageStats(startDate?: string, endDate?: string): Promise<APIResponse<UsageStats>> {
        const params = new URLSearchParams()
        if (startDate) params.append('start_date', startDate)
        if (endDate) params.append('end_date', endDate)

        const response = await apiClient.get(`/api/usage?${params.toString()}`)
        return response.data
    },

    async getTransactions(limit: number = 50): Promise<APIResponse<Transaction[]>> {
        const response = await apiClient.get(`/api/transactions?limit=${limit}`)
        return response.data
    },

    async purchaseCredits(amount: number, paymentMethod: string = 'manual'): Promise<APIResponse<any>> {
        const response = await apiClient.post('/api/credits/purchase', {
            amount,
            payment_method: paymentMethod,
        })
        return response.data
    },
}
