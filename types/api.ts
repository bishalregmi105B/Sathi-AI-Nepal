// User types
export interface User {
    id: number
    email: string
    name: string
    role: 'user' | 'admin'
    credits_balance: number
    subscription_tier: 'free' | 'basic' | 'pro' | 'enterprise' | 'custom'
    is_active: boolean
    created_at: string
    last_login?: string
}

// Auth types
export interface LoginRequest {
    email: string
    password: string
}

export interface RegisterRequest {
    email: string
    password: string
    name: string
}

export interface AuthResponse {
    success: boolean
    data: {
        user: User
        tokens: {
            access_token: string
            refresh_token?: string
        }
    }
    message: string
}

// API Key types
export interface APIKey {
    id: number
    name: string
    key_prefix: string
    last_used_at?: string
    usage_count: number
    created_at: string
    is_active: boolean
}

export interface CreateAPIKeyResponse {
    success: boolean
    data: {
        api_key: string  // Full key, only shown once
        key_id: number
        name: string
        created_at: string
        warning: string
    }
}

// Usage types
export interface UsageLog {
    id: number
    model: string
    input_tokens: number
    output_tokens: number
    total_tokens: number
    total_cost: number
    created_at: string
    endpoint: string
    status_code: number
}

export interface UsageStats {
    total_requests: number
    total_tokens: number
    total_cost: number
    by_model: {
        [model: string]: {
            requests: number
            tokens: number
            cost: number
        }
    }
    by_date: {
        [date: string]: {
            requests: number
            tokens: number
            cost: number
        }
    }
}

// Transaction types
export interface Transaction {
    id: number
    transaction_type: 'purchase' | 'usage' | 'refund' | 'adjustment' | 'subscription'
    amount: number
    balance_before: number
    balance_after: number
    description: string
    created_at: string
    status: string
}

// Subscription types
export interface SubscriptionPackage {
    id: number
    name: string
    tier: 'free' | 'basic' | 'pro' | 'enterprise' | 'custom'
    price: number
    currency: string
    included_credits: number
    rate_limit_per_minute: number
    rate_limit_per_day: number
    max_api_keys: number
    description?: string
    features: string[]
    is_active: boolean
    is_visible: boolean
}

// Admin types
export interface AdminUser {
    id: number
    email: string
    name: string
    role: string
    credits_balance: number
    subscription_tier: string
    is_active: boolean
    created_at: string
    last_login?: string
}

export interface SystemStats {
    total_requests: number
    total_tokens: number
    total_cost: number
    top_users: {
        email: string
        requests: number
        tokens: number
        cost: number
    }[]
}

// API Response types
export interface APIResponse<T = any> {
    success: boolean
    data: T
    message?: string
}

export interface APIError {
    error: {
        message: string
        type: string
        code?: number
    }
}
