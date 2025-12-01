'use client'

import { useQuery } from '@tanstack/react-query'
import { adminService } from '@/lib/api/services/admin'
import { formatCurrency, formatNumber } from '@/lib/utils'

export default function AnalyticsPage() {
    const { data: stats, isLoading } = useQuery({
        queryKey: ['admin-analytics'],
        queryFn: () => adminService.getSystemStats(),
    })

    const statsData = stats?.data

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Analytics & Statistics</h1>
                <p className="text-gray-600 mt-1">Detailed system analytics and insights</p>
            </div>

            {/* Overview Stats */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <dt className="text-sm font-medium text-gray-500 truncate">Total API Calls</dt>
                        <dd className="mt-1 text-3xl font-semibold text-gray-900">
                            {isLoading ? '...' : formatNumber(statsData?.total_requests || 0)}
                        </dd>
                    </div>
                    <div className="bg-gray-50 px-5 py-3">
                        <div className="text-sm text-gray-600">
                            System-wide requests
                        </div>
                    </div>
                </div>

                <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <dt className="text-sm font-medium text-gray-500 truncate">Tokens Processed</dt>
                        <dd className="mt-1 text-3xl font-semibold text-gray-900">
                            {isLoading ? '...' : formatNumber(statsData?.total_tokens || 0)}
                        </dd>
                    </div>
                    <div className="bg-gray-50 px-5 py-3">
                        <div className="text-sm text-gray-600">
                            Input + output tokens
                        </div>
                    </div>
                </div>

                <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <dt className="text-sm font-medium text-gray-500 truncate">Total Revenue</dt>
                        <dd className="mt-1 text-3xl font-semibold text-gray-900">
                            {isLoading ? '...' : formatCurrency(statsData?.total_cost || 0)}
                        </dd>
                    </div>
                    <div className="bg-gray-50 px-5 py-3">
                        <div className="text-sm text-gray-600">
                            Credits consumed
                        </div>
                    </div>
                </div>
            </div>

            {/* Top Performing Users */}
            {statsData?.top_users && statsData.top_users.length > 0 && (
                <div className="bg-white shadow rounded-lg p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Top 10 Users by Activity</h2>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rank</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Requests</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tokens</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Spend</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {statsData.top_users.slice(0, 10).map((user, idx) => (
                                    <tr key={idx} className={idx < 3 ? 'bg-yellow-50' : ''}>
                                        <td className="px-4 py-3 text-sm font-medium text-gray-900">
                                            {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`}
                                        </td>
                                        <td className="px-4 py-3 text-sm text-gray-900">{user.email}</td>
                                        <td className="px-4 py-3 text-sm text-gray-500">{formatNumber(user.requests)}</td>
                                        <td className="px-4 py-3 text-sm text-gray-500">{formatNumber(user.tokens)}</td>
                                        <td className="px-4 py-3 text-sm font-medium text-green-600">
                                            {formatCurrency(user.cost)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* System Health */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white shadow rounded-lg p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">System Health</h2>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">API Status</span>
                            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                                Operational
                            </span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Database</span>
                            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                                Connected
                            </span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">G4F Server</span>
                            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                                Running
                            </span>
                        </div>
                    </div>
                </div>

                <div className="bg-white shadow rounded-lg p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h2>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Avg Request/User</span>
                            <span className="text-sm font-medium text-gray-900">
                                {isLoading ? '...' : statsData?.top_users?.[0]
                                    ? formatNumber(Math.round(statsData.total_requests / Math.max(statsData.top_users.length, 1)))
                                    : '0'}
                            </span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Avg Tokens/Request</span>
                            <span className="text-sm font-medium text-gray-900">
                                {isLoading ? '...' : statsData
                                    ? formatNumber(Math.round(statsData.total_tokens / Math.max(statsData.total_requests, 1)))
                                    : '0'}
                            </span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Avg Cost/Request</span>
                            <span className="text-sm font-medium text-gray-900">
                                {isLoading ? '...' : statsData
                                    ? formatCurrency(statsData.total_cost / Math.max(statsData.total_requests, 1))
                                    : '$0.00'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
