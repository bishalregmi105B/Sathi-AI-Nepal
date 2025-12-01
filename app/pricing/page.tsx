'use client'

import { useQuery } from '@tanstack/react-query'
import { subscriptionsService } from '@/lib/api/services/subscriptions'
import { formatCurrency } from '@/lib/utils'
import Link from 'next/link'

export default function PricingPage() {
    const { data, isLoading } = useQuery({
        queryKey: ['pricing-packages'],
        queryFn: () => subscriptionsService.getPackages(),
    })

    const packages = data?.data || []

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navigation */}
            <nav className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <Link href="/" className="text-2xl font-bold text-blue-600">
                            G4F SaaS Platform
                        </Link>
                        <div className="flex gap-4">
                            <Link href="/login" className="text-gray-700 hover:text-blue-600 px-3 py-2">
                                Login
                            </Link>
                            <Link
                                href="/register"
                                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                            >
                                Get Started
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Pricing Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        Simple, Transparent Pricing
                    </h1>
                    <p className="text-xl text-gray-600">
                        Choose the perfect plan for your needs. Pay only for what you use.
                    </p>
                </div>

                {isLoading ? (
                    <div className="grid md:grid-cols-4 gap-8">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="bg-white rounded-xl shadow-sm p-8 animate-pulse">
                                <div className="h-6 bg-gray-200 rounded mb-4"></div>
                                <div className="h-10 bg-gray-200 rounded mb-6"></div>
                                <div className="space-y-2">
                                    {[1, 2, 3, 4].map((j) => (
                                        <div key={j} className="h-4 bg-gray-200 rounded"></div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid md:grid-cols-4 gap-8">
                        {packages.filter(pkg => pkg.is_visible).map((pkg) => (
                            <div
                                key={pkg.id}
                                className={`relative bg-white rounded-xl shadow-lg p-8 ${pkg.tier === 'pro' ? 'ring-2 ring-blue-600 scale-105' : ''
                                    }`}
                            >
                                {pkg.tier === 'pro' && (
                                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                        <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                                            Popular
                                        </span>
                                    </div>
                                )}

                                <div className="text-center">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2 capitalize">
                                        {pkg.name}
                                    </h3>
                                    <div className="mb-6">
                                        <span className="text-4xl font-bold text-gray-900">
                                            {formatCurrency(pkg.price)}
                                        </span>
                                        <span className="text-gray-600">/month</span>
                                    </div>

                                    <div className="text-sm text-gray-600 mb-6">
                                        {formatCurrency(pkg.included_credits)} credits/month
                                    </div>

                                    <Link
                                        href="/register"
                                        className={`block w-full py-3 px-6 rounded-lg font-semibold ${pkg.tier === 'pro'
                                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                                            : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                                            }`}
                                    >
                                        Get Started
                                    </Link>
                                </div>

                                <div className="mt-8 space-y-3">
                                    <div className="flex items-center text-sm">
                                        <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                        </svg>
                                        <span>{pkg.rate_limit_per_minute} requests/minute</span>
                                    </div>
                                    <div className="flex items-center text-sm">
                                        <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                        </svg>
                                        <span>{pkg.rate_limit_per_day.toLocaleString()} requests/day</span>
                                    </div>
                                    <div className="flex items-center text-sm">
                                        <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                        </svg>
                                        <span>{pkg.max_api_keys} API keys</span>
                                    </div>
                                    {pkg.description && (
                                        <div className="flex items-start text-sm">
                                            <svg className="w-5 h-5 text-green-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                            </svg>
                                            <span className="text-gray-600">{pkg.description}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
