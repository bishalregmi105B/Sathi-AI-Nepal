'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { keysService } from '@/lib/api/services/keys'
import { formatDate, copyToClipboard, getErrorMessage } from '@/lib/utils'

export default function ApiKeysPage() {
    const queryClient = useQueryClient()
    const [newKeyName, setNewKeyName] = useState('')
    const [showCreateForm, setShowCreateForm] = useState(false)
    const [createdKey, setCreatedKey] = useState<string | null>(null)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    const { data, isLoading } = useQuery({
        queryKey: ['api-keys'],
        queryFn: () => keysService.getApiKeys(),
    })

    const createMutation = useMutation({
        mutationFn: (name: string) => keysService.createApiKey(name),
        onSuccess: (response) => {
            queryClient.invalidateQueries({ queryKey: ['api-keys'] })
            setCreatedKey(response.data.api_key)
            setNewKeyName('')
            setShowCreateForm(false)
            setSuccess('API key created successfully!')
            setTimeout(() => setSuccess(''), 5000)
        },
        onError: (err) => {
            setError(getErrorMessage(err))
            setTimeout(() => setError(''), 5000)
        },
    })

    const deleteMutation = useMutation({
        mutationFn: (id: number) => keysService.deleteApiKey(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['api-keys'] })
            setSuccess('API key deleted successfully!')
            setTimeout(() => setSuccess(''), 5000)
        },
        onError: (err) => {
            setError(getErrorMessage(err))
            setTimeout(() => setError(''), 5000)
        },
    })

    const handleCopy = (text: string) => {
        copyToClipboard(text)
        setSuccess('Copied to clipboard!')
        setTimeout(() => setSuccess(''), 3000)
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">API Keys</h1>
                    <p className="text-gray-600 mt-1">Manage your API keys for authentication</p>
                </div>
                <button
                    onClick={() => setShowCreateForm(!showCreateForm)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                    Create New Key
                </button>
            </div>

            {/* Success/Error Messages */}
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

            {/* Created Key Display */}
            {createdKey && (
                <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-lg">
                    <h3 className="font-semibold text-yellow-900 mb-2">⚠️  Save Your API Key</h3>
                    <p className="text-sm text-yellow-800 mb-3">
                        This is the only time you'll see this key. Copy it now and store it securely.
                    </p>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={createdKey}
                            readOnly
                            className="flex-1 px-3 py-2 border border-yellow-300 rounded bg-white font-mono text-sm"
                        />
                        <button
                            onClick={() => handleCopy(createdKey)}
                            className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-700"
                        >
                            Copy
                        </button>
                    </div>
                    <button
                        onClick={() => setCreatedKey(null)}
                        className="mt-3 text-sm text-yellow-700 hover:text-yellow-900"
                    >
                        I've saved it, dismiss this message
                    </button>
                </div>
            )}

            {/* Create Form */}
            {showCreateForm && (
                <div className="bg-white shadow rounded-lg p-6">
                    <h3 className="text-lg font-semibold mb-4">Create New API Key</h3>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={newKeyName}
                            onChange={(e) => setNewKeyName(e.target.value)}
                            placeholder="Key name (e.g., Production App)"
                            className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button
                            onClick={() => createMutation.mutate(newKeyName || 'Unnamed Key')}
                            disabled={createMutation.isPending}
                            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                        >
                            {createMutation.isPending ? 'Creating...' : 'Create'}
                        </button>
                        <button
                            onClick={() => setShowCreateForm(false)}
                            className="px-4 py-2 text-gray-600 hover:text-gray-900"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            {/* API Keys List */}
            <div className="bg-white shadow rounded-lg overflow-hidden">
                {isLoading ? (
                    <div className="p-8 text-center text-gray-500">Loading...</div>
                ) : data?.data.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                        No API keys yet. Create one to get started!
                    </div>
                ) : (
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Name
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Key Prefix
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Usage
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Last Used
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Created
                                </th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {data?.data.map((key) => (
                                <tr key={key.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                        {key.name || 'Unnamed'}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">
                                        {key.key_prefix}...
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {key.usage_count} requests
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {key.last_used_at ? formatDate(key.last_used_at) : 'Never'}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {formatDate(key.created_at)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button
                                            onClick={() => {
                                                if (confirm('Are you sure you want to delete this API key?')) {
                                                    deleteMutation.mutate(key.id)
                                                }
                                            }}
                                            disabled={deleteMutation.isPending}
                                            className="text-red-600 hover:text-red-900 disabled:opacity-50"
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
