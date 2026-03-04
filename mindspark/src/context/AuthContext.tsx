import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
    id: number;
    name: string;
    email: string;
    streak: number;
    avatar_url?: string;
    role?: string;
}

interface AuthCtx {
    user: User | null;
    token: string | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthCtx>(null!);
export const useAuth = () => useContext(AuthContext);

async function apiFetch(path: string, options?: RequestInit) {
    const res = await fetch(`/api${path}`, options);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Request failed');
    return data;
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(() => localStorage.getItem('ms_token'));
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!token) { setLoading(false); return; }
        apiFetch('/auth/me', { headers: { Authorization: `Bearer ${token}` } })
            .then(d => setUser(d.user))
            .catch(() => { localStorage.removeItem('ms_token'); setToken(null); })
            .finally(() => setLoading(false));
    }, [token]);

    const save = (t: string, u: User) => {
        localStorage.setItem('ms_token', t);
        setToken(t); setUser(u);
    };

    const login = async (email: string, password: string) => {
        const d = await apiFetch('/auth/login', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });
        save(d.token, d.user);
    };

    const register = async (name: string, email: string, password: string) => {
        const d = await apiFetch('/auth/register', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password }),
        });
        save(d.token, d.user);
    };

    const logout = () => {
        localStorage.removeItem('ms_token');
        setToken(null); setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
