'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { adminService } from '@/lib/api/services/admin'
import { formatCurrency, getErrorMessage } from '@/lib/utils'
import type { SubscriptionPackage } from '@/types/api'

export default function PackagesPage() {
    const queryClient = useQueryClient()
    const [showForm, setShowForm] = useState(false)
    const [editingPackage, setEditingPackage] = useState<SubscriptionPackage | null>(null)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')


    const [formData, setFormData] = useState<{
        name: string;
        tier: 'free' | 'basic' | 'pro' | 'enterprise' | 'custom';
        price: number;
        included_credits: number;
        rate_limit_per_minute: number;
        rate_limit_per_day: number;
        max_api_keys: number;
        description: string;
        is_active: boolean;
        is_visible: boolean;
    }>({
        name: '',
        tier: 'basic',
        price: 0,
        included_credits: 0,
        rate_limit_per_minute: 60,
        rate_limit_per_day: 10000,
        max_api_keys: 5,
        description: '',
        is_active: true,
        is_visible: true,
    })

    const { data, isLoading } = useQuery({
        queryKey: ['admin-packages'],
        queryFn: () => adminService.getAllPackages(),
    })

    const createMutation = useMutation({
        mutationFn: (data: Partial<SubscriptionPackage>) => adminService.createPackage(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-packages'] })
            setSuccess('Package created successfully!')
            resetForm()
            setTimeout(() => setSuccess(''), 5000)
        },
        onError: (err) => {
            setError(getErrorMessage(err))
            setTimeout(() => setError(''), 5000)
        },
    })

    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: number; data: Partial<SubscriptionPackage> }) =>
            adminService.updatePackage(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-packages'] })
            setSuccess('Package updated successfully!')
            resetForm()
            setTimeout(() => setSuccess(''), 5000)
        },
        onError: (err) => {
            setError(getErrorMessage(err))
            setTimeout(() => setError(''), 5000)
        },
    })

    const deleteMutation = useMutation({
        mutationFn: (id: number) => adminService.deletePackage(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-packages'] })
            setSuccess('Package deleted successfully!')
            setTimeout(() => setSuccess(''), 5000)
        },
        onError: (err) => {
            setError(getErrorMessage(err))
            setTimeout(() => setError(''), 5000)
        },
    })

    const resetForm = () => {
        setFormData({
            name: '',
            tier: 'basic',
            price: 0,
            included_credits: 0,
            rate_limit_per_minute: 60,
            rate_limit_per_day: 10000,
            max_api_keys: 5,
            description: '',
            is_active: true,
            is_visible: true,
        })
        setShowForm(false)
        setEditingPackage(null)
    }

    const handleEdit = (pkg: SubscriptionPackage) => {
        setEditingPackage(pkg)
        setFormData({
            name: pkg.name,
            tier: pkg.tier,
            price: pkg.price,
            included_credits: pkg.included_credits,
            rate_limit_per_minute: pkg.rate_limit_per_minute,
            rate_limit_per_day: pkg.rate_limit_per_day,
            max_api_keys: pkg.max_api_keys,
            description: pkg.description || '',
            is_active: pkg.is_active,
            is_visible: pkg.is_visible,
        })
        setShowForm(true)
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (editingPackage) {
            updateMutation.mutate({ id: editingPackage.id, data: formData })
        } else {
            createMutation.mutate(formData)
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Package Management</h1>
                    <p className="text-gray-600 mt-1">Manage subscription packages and pricing</p>
                </div>
                <button
                    onClick={() => {
                        resetForm()
                        setShowForm(true)
                    }}
                    className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
                >
                    Create Package
                </button>
            </div>

            {/* Messages */}
            {success && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
                    {success}
                </div>
            )}
            {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded">
                    {error}
                </div>
            )}

            {/* Package Form */}
            {showForm && (
                <div className="bg-white shadow rounded-lg p-6">
                    <h3 className="text-lg font-semibold mb-4">
                        {editingPackage ? 'Edit Package' : 'Create New Package'}
                    </h3>
                    <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Tier</label>
                            <select
                                value={formData.tier}
                                onChange={(e) => setFormData({ ...formData, tier: e.target.value as any })}
                                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                            >
                                <option value="free">Free</option>
                                <option value="basic">Basic</option>
                                <option value="pro">Pro</option>
                                <option value="enterprise">Enterprise</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Price (USD)</label>
                            <input
                                type="number"
                                step="0.01"
                                required
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Credits/Month</label>
                            <input
                                type="number"
                                step="0.01"
                                required
                                value={formData.included_credits}
                                onChange={(e) => setFormData({ ...formData, included_credits: parseFloat(e.target.value) })}
                                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Rate Limit/Min</label>
                            <input
                                type="number"
                                required
                                value={formData.rate_limit_per_minute}
                                onChange={(e) => setFormData({ ...formData, rate_limit_per_minute: parseInt(e.target.value) })}
                                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Rate Limit/Day</label>
                            <input
                                type="number"
                                required
                                value={formData.rate_limit_per_day}
                                onChange={(e) => setFormData({ ...formData, rate_limit_per_day: parseInt(e.target.value) })}
                                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Max API Keys</label>
                            <input
                                type="number"
                                required
                                value={formData.max_api_keys}
                                onChange={(e) => setFormData({ ...formData, max_api_keys: parseInt(e.target.value) })}
                                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                        </div>

                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                            <textarea
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                rows={3}
                                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                        </div>

                        <div className="flex items-center gap-6">
                            <label className="flex items-center">
                                <input
                                    type="checkbox"
                                    checked={formData.is_active}
                                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                                    className="mr-2"
                                />
                                <span className="text-sm font-medium text-gray-700">Active</span>
                            </label>
                            <label className="flex items-center">
                                <input
                                    type="checkbox"
                                    checked={formData.is_visible}
                                    onChange={(e) => setFormData({ ...formData, is_visible: e.target.checked })}
                                    className="mr-2"
                                />
                                <span className="text-sm font-medium text-gray-700">Visible</span>
                            </label>
                        </div>

                        <div className="col-span-2 flex gap-2">
                            <button
                                type="submit"
                                className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700"
                            >
                                {editingPackage ? 'Update' : 'Create'}
                            </button>
                            <button
                                type="button"
                                onClick={resetForm}
                                className="px-6 py-2 text-gray-600 hover:text-gray-900"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Packages List */}
            <div className="bg-white shadow rounded-lg overflow-hidden">
                {isLoading ? (
                    <div className="p-8 text-center text-gray-500">Loading...</div>
                ) : (
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tier</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Credits</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {data?.data.map((pkg) => (
                                <tr key={pkg.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                        {pkg.name}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">
                                        {pkg.tier}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {formatCurrency(pkg.price)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {formatCurrency(pkg.included_credits)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span className={`px-2 py-1 rounded-full text-xs ${pkg.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                            }`}>
                                            {pkg.is_active ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                                        <button
                                            onClick={() => handleEdit(pkg)}
                                            className="text-purple-600 hover:text-purple-900"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => {
                                                if (confirm('Are you sure you want to delete this package?')) {
                                                    deleteMutation.mutate(pkg.id)
                                                }
                                            }}
                                            className="text-red-600 hover:text-red-900"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    )
}
