'use client'

import { useQuery } from '@tanstack/react-query'
import { billingService } from '@/lib/api/services/billing'
import { keysService } from '@/lib/api/services/keys'
import { formatCurrency, formatNumber } from '@/lib/utils'
import Link from 'next/link'

export default function DashboardPage() {
    const { data: balance, isLoading: balanceLoading } = useQuery({
        queryKey: ['balance'],
        queryFn: () => billingService.getBalance(),
    })

    const { data: apiKeys, isLoading: keysLoading } = useQuery({
        queryKey: ['api-keys'],
        queryFn: () => keysService.getApiKeys(),
    })

    const { data: usage, isLoading: usageLoading } = useQuery({
        queryKey: ['usage-stats'],
        queryFn: () => billingService.getUsageStats(),
    })

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-600 mt-1">Welcome to your API dashboard</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {/* Credit Balance */}
                <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="text-3xl">💰</div>
                            </div>
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-sm font-medium text-gray-500 truncate">
                                        Credit Balance
                                    </dt>
                                    <dd className="text-2xl font-semibold text-gray-900">
                                        {balanceLoading ? (
                                            <div className="h-8 w-24 bg-gray-200 animate-pulse rounded"></div>
                                        ) : (
                                            formatCurrency(balance?.data.credits_balance || 0)
                                        )}
                                    </dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                    <div className="bg-gray-50 px-5 py-3">
                        <Link href="/dashboard/billing" className="text-sm text-blue-600 hover:text-blue-700">
                            Purchase credits →
                        </Link>
                    </div>
                </div>

                {/* API Keys */}
                <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="text-3xl">🔑</div>
                            </div>
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-sm font-medium text-gray-500 truncate">
                                        Active API Keys
                                    </dt>
                                    <dd className="text-2xl font-semibold text-gray-900">
                                        {keysLoading ? (
                                            <div className="h-8 w-12 bg-gray-200 animate-pulse rounded"></div>
                                        ) : (
                                            apiKeys?.data.filter(k => k.is_active).length || 0
                                        )}
                                    </dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                    <div className="bg-gray-50 px-5 py-3">
                        <Link href="/dashboard/api-keys" className="text-sm text-blue-600 hover:text-blue-700">
                            Manage keys →
                        </Link>
                    </div>
                </div>

                {/* Total Requests */}
                <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="text-3xl">📈</div>
                            </div>
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-sm font-medium text-gray-500 truncate">
                                        Total Requests
                                    </dt>
                                    <dd className="text-2xl font-semibold text-gray-900">
                                        {usageLoading ? (
                                            <div className="h-8 w-20 bg-gray-200 animate-pulse rounded"></div>
                                        ) : (
                                            formatNumber(usage?.data.total_requests || 0)
                                        )}
                                    </dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                    <div className="bg-gray-50 px-5 py-3">
                        <Link href="/dashboard/usage" className="text-sm text-blue-600 hover:text-blue-700">
                            View details →
                        </Link>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white shadow rounded-lg p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Link
                        href="/dashboard/api-keys"
                        className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
                    >
                        <div className="text-2xl mr-3">➕</div>
                        <div>
                            <div className="font-medium text-gray-900">Create API Key</div>
                            <div className="text-sm text-gray-500">Generate a new API key for your application</div>
                        </div>
                    </Link>
                    <Link
                        href="/dashboard/usage"
                        className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
                    >
                        <div className="text-2xl mr-3">📊</div>
                        <div>
                            <div className="font-medium text-gray-900">View Usage</div>
                            <div className="text-sm text-gray-500">Check your API usage and statistics</div>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    )
}
