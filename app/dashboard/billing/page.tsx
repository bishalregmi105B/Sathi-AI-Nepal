'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { billingService } from '@/lib/api/services/billing'
import { formatCurrency, formatDate, getErrorMessage } from '@/lib/utils'

export default function BillingPage() {
    const queryClient = useQueryClient()
    const [showPurchaseForm, setShowPurchaseForm] = useState(false)
    const [amount, setAmount] = useState('')
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    const { data: balance } = useQuery({
        queryKey: ['balance'],
        queryFn: () => billingService.getBalance(),
    })

    const { data: transactions, isLoading } = useQuery({
        queryKey: ['transactions'],
        queryFn: () => billingService.getTransactions(50),
    })

    const purchaseMutation = useMutation({
        mutationFn: (amount: number) => billingService.purchaseCredits(amount, 'manual'),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['balance'] })
            queryClient.invalidateQueries({ queryKey: ['transactions'] })
            setSuccess('Credits purchased successfully!')
            setShowPurchaseForm(false)
            setAmount('')
            setTimeout(() => setSuccess(''), 5000)
        },
        onError: (err) => {
            setError(getErrorMessage(err))
            setTimeout(() => setError(''), 5000)
        },
    })

    const handlePurchase = () => {
        const amountNum = parseFloat(amount)
        if (isNaN(amountNum) || amountNum <= 0) {
            setError('Please enter a valid amount')
            return
        }
        purchaseMutation.mutate(amountNum)
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Billing</h1>
                    <p className="text-gray-600 mt-1">Manage your credits and view transaction history</p>
                </div>
                <button
                    onClick={() => setShowPurchaseForm(!showPurchaseForm)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                    Purchase Credits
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

            {/* Current Balance */}
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow rounded-lg p-6">
                <h2 className="text-lg font-medium opacity-90 mb-2">Current Balance</h2>
                <div className="text-4xl font-bold">
                    {formatCurrency(balance?.data.credits_balance || 0)}
                </div>
                <p className="text-sm opacity-75 mt-2">
                    Subscription: {balance?.data.subscription_tier || 'Free'}
                </p>
            </div>

            {/* Purchase Form */}
            {showPurchaseForm && (
                <div className="bg-white shadow rounded-lg p-6">
                    <h3 className="text-lg font-semibold mb-4">Purchase Credits</h3>
                    <div className="flex gap-2">
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Amount (USD)
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                min="1"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                placeholder="10.00"
                                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div className="flex items-end gap-2">
                            <button
                                onClick={handlePurchase}
                                disabled={purchaseMutation.isPending}
                                className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                            >
                                {purchaseMutation.isPending ? 'Processing...' : 'Purchase'}
                            </button>
                            <button
                                onClick={() => setShowPurchaseForm(false)}
                                className="px-4 py-2 text-gray-600 hover:text-gray-900"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                        Note: This is a demo. In production, integrate with a payment processor like Stripe.
                    </p>
                </div>
            )}

            {/* Transaction History */}
            <div className="bg-white shadow rounded-lg overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-900">Transaction History</h2>
                </div>
                {isLoading ? (
                    <div className="p-8 text-center text-gray-500">Loading...</div>
                ) : transactions?.data.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">No transactions yet</div>
                ) : (
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Amount</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Balance</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {transactions?.data.map((transaction) => (
                                <tr key={transaction.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {formatDate(transaction.created_at)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        <span className="capitalize">{transaction.transaction_type}</span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-500">
                                        {transaction.description || '-'}
                                    </td>
                                    <td className={`px-6 py-4 whitespace-nowrap text-sm text-right font-medium ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                                        }`}>
                                        {transaction.amount > 0 ? '+' : ''}{formatCurrency(transaction.amount)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                                        {formatCurrency(transaction.balance_after)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span className={`px-2 py-1 rounded-full text-xs ${transaction.status === 'completed'
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {transaction.status}
                                        </span>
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
