'use client'

import { useQuery } from '@tanstack/react-query'
import { adminService } from '@/lib/api/services/admin'
import { formatCurrency, formatNumber } from '@/lib/utils'
import Link from 'next/link'

export default function AdminDashboardPage() {
    const { data: stats, isLoading } = useQuery({
        queryKey: ['admin-stats'],
        queryFn: () => adminService.getSystemStats(),
    })

    const statsData = stats?.data

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-gray-600 mt-1">System overview and statistics</p>
            </div>

            {/* System Stats */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="text-3xl">📊</div>
                            </div>
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-sm font-medium text-gray-500 truncate">
                                        Total Requests
                                    </dt>
                                    <dd className="text-2xl font-semibold text-gray-900">
                                        {isLoading ? '...' : formatNumber(statsData?.total_requests || 0)}
                                    </dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="text-3xl">🎯</div>
                            </div>
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-sm font-medium text-gray-500 truncate">
                                        Total Tokens
                                    </dt>
                                    <dd className="text-2xl font-semibold text-gray-900">
                                        {isLoading ? '...' : formatNumber(statsData?.total_tokens || 0)}
                                    </dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <div className="text-3xl">💰</div>
                            </div>
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-sm font-medium text-gray-500 truncate">
                                        Total Revenue
                                    </dt>
                                    <dd className="text-2xl font-semibold text-gray-900">
                                        {isLoading ? '...' : formatCurrency(statsData?.total_cost || 0)}
                                    </dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Top Users */}
            {statsData?.top_users && statsData.top_users.length > 0 && (
                <div className="bg-white shadow rounded-lg p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Top Users by Usage</h2>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead>
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Requests</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tokens</th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cost</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {statsData.top_users.slice(0, 10).map((user, idx) => (
                                    <tr key={idx}>
                                        <td className="px-4 py-3 text-sm font-medium text-gray-900">{user.email}</td>
                                        <td className="px-4 py-3 text-sm text-gray-500">{formatNumber(user.requests)}</td>
                                        <td className="px-4 py-3 text-sm text-gray-500">{formatNumber(user.tokens)}</td>
                                        <td className="px-4 py-3 text-sm text-gray-500">{formatCurrency(user.cost)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Quick Actions */}
            <div className="bg-white shadow rounded-lg p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Link
                        href="/admin/packages"
                        className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-purple-300 transition-colors"
                    >
                        <div className="text-2xl mr-3">📦</div>
                        <div>
                            <div className="font-medium text-gray-900">Manage Packages</div>
                            <div className="text-sm text-gray-500">Create, edit, or delete subscription packages</div>
                        </div>
                    </Link>
                    <Link
                        href="/admin/users"
                        className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-purple-300 transition-colors"
                    >
                        <div className="text-2xl mr-3">👥</div>
                        <div>
                            <div className="font-medium text-gray-900">Manage Users</div>
                            <div className="text-sm text-gray-500">View users and adjust credits</div>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    )
}
