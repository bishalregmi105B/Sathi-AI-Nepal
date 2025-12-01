'use client'

import ProtectedRoute from '@/components/auth/protected-route'
import { useAuth } from '@/lib/auth/auth-context'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const { user, isAdmin, logout, loading } = useAuth()
    const pathname = usePathname()
    const router = useRouter()

    useEffect(() => {
        if (!loading && !isAdmin) {
            router.push('/dashboard')
        }
    }, [isAdmin, loading, router])

    const navigation = [
        { name: 'Dashboard', href: '/admin', icon: '📊' },
        { name: 'Packages', href: '/admin/packages', icon: '📦' },
        { name: 'Users', href: '/admin/users', icon: '👥' },
        { name: 'Analytics', href: '/admin/analytics', icon: '📈' },
    ]

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            </div>
        )
    }

    if (!isAdmin) {
        return null
    }

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-gray-50">
                {/* Top Navigation */}
                <nav className="bg-purple-600 shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between h-16 items-center">
                            <div className="text-xl font-bold text-white">
                                Admin Panel
                            </div>
                            <div className="flex items-center gap-4">
                                <Link
                                    href="/dashboard"
                                    className="text-sm text-white hover:text-purple-100"
                                >
                                    ← Back to Dashboard
                                </Link>
                                <div className="text-sm text-white">
                                    {user?.email}
                                </div>
                                <button
                                    onClick={logout}
                                    className="text-sm text-white hover:text-purple-100"
                                >
                                    Logout
                                </button>
                            </div>
                        </div>
                    </div>
                </nav>

                <div className="flex">
                    {/* Sidebar */}
                    <aside className="w-64 bg-white min-h-[calc(100vh-4rem)] shadow-sm">
                        <nav className="p-4 space-y-1">
                            {navigation.map((item) => {
                                const isActive = pathname === item.href
                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isActive
                                                ? 'bg-purple-50 text-purple-600'
                                                : 'text-gray-700 hover:bg-gray-50'
                                            }`}
                                    >
                                        <span>{item.icon}</span>
                                        {item.name}
                                    </Link>
                                )
                            })}
                        </nav>
                    </aside>

                    {/* Main Content */}
                    <main className="flex-1 p-8">
                        {children}
                    </main>
                </div>
            </div>
        </ProtectedRoute>
    )
}
