'use client'

import ProtectedRoute from '@/components/auth/protected-route'
import { useAuth } from '@/lib/auth/auth-context'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const { user, logout } = useAuth()
    const pathname = usePathname()

    const navigation = [
        { name: 'Dashboard', href: '/dashboard', icon: '📊' },
        { name: 'API Keys', href: '/dashboard/api-keys', icon: '🔑' },
        { name: 'Usage', href: '/dashboard/usage', icon: '📈' },
        { name: 'Billing', href: '/dashboard/billing', icon: '💳' },
    ]

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-gray-50">
                {/* Top Navigation */}
                <nav className="bg-white shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between h-16 items-center">
                            <div className="text-xl font-bold text-blue-600">
                                G4F SaaS Platform
                            </div>
                            <div className="flex items-center gap-4">
                                {user?.role === 'admin' && (
                                    <Link
                                        href="/admin"
                                        className="text-sm text-purple-600 hover:text-purple-700 font-medium"
                                    >
                                        Admin Panel
                                    </Link>
                                )}
                                <div className="text-sm">
                                    <span className="text-gray-600">{user?.email}</span>
                                </div>
                                <button
                                    onClick={logout}
                                    className="text-sm text-gray-600 hover:text-gray-900"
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
                                                ? 'bg-blue-50 text-blue-600'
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
