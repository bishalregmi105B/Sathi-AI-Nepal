'use client'

import { useQuery } from '@tanstack/react-query'
import { billingService } from '@/lib/api/services/billing'
import { formatCurrency, formatDate, formatNumber } from '@/lib/utils'

export default function UsagePage() {
    const { data: usage, isLoading } = useQuery({
        queryKey: ['usage-stats'],
        queryFn: () => billingService.getUsageStats(),
    })

    const usageData = usage?.data

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Usage Statistics</h1>
                <p className="text-gray-600 mt-1">Monitor your API usage and costs</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <dt className="text-sm font-medium text-gray-500 truncate">Total Requests</dt>
                        <dd className="mt-1 text-3xl font-semibold text-gray-900">
                            {isLoading ? '...' : formatNumber(usageData?.total_requests || 0)}
                        </dd>
                    </div>
                </div>

                <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <dt className="text-sm font-medium text-gray-500 truncate">Total Tokens</dt>
                        <dd className="mt-1 text-3xl font-semibold text-gray-900">
                            {isLoading ? '...' : formatNumber(usageData?.total_tokens || 0)}
                        </dd>
                    </div>
                </div>

                <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <dt className="text-sm font-medium text-gray-500 truncate">Total Cost</dt>
                        <dd className="mt-1 text-3xl font-semibold text-gray-900">
                            {isLoading ? '...' : formatCurrency(usageData?.total_cost || 0)}
                        </dd>
                    </div>
                </div>
            </div>

            {/* Usage by Model */}
            {usageData?.by_model && Object.keys(usageData.by_model).length > 0 && (
                <div className="bg-white shadow rounded-lg p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Usage by Model</h2>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead>
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Model</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Requests</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tokens</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cost</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {Object.entries(usageData.by_model).map(([model, stats]) => (
                                    <tr key={model}>
                                        <td className="px-4 py-3 text-sm font-medium text-gray-900">{model}</td>
                                        <td className="px-4 py-3 text-sm text-gray-500">{formatNumber(stats.requests)}</td>
                                        <td className="px-4 py-3 text-sm text-gray-500">{formatNumber(stats.tokens)}</td>
                                        <td className="px-4 py-3 text-sm text-gray-500">{formatCurrency(stats.cost)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Usage by Date */}
            {usageData?.by_date && Object.keys(usageData.by_date).length > 0 && (
                <div className="bg-white shadow rounded-lg p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Daily Usage</h2>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead>
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Requests</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tokens</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cost</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {Object.entries(usageData.by_date).slice(0, 10).map(([date, stats]) => (
                                    <tr key={date}>
                                        <td className="px-4 py-3 text-sm font-medium text-gray-900">{date}</td>
                                        <td className="px-4 py-3 text-sm text-gray-500">{formatNumber(stats.requests)}</td>
                                        <td className="px-4 py-3 text-sm text-gray-500">{formatNumber(stats.tokens)}</td>
                                        <td className="px-4 py-3 text-sm text-gray-500">{formatCurrency(stats.cost)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    )
}
