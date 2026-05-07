// app/dashboard/page.tsx
'use client'

import { useAuth } from '@/context/aula-4/AuthContext'
import { Button } from '@/components/aula-2/Button'

export default function Dashboard() {
    const { user, logout } = useAuth()

    if (!user) return null

    return (
         <div className="grid gap-y-4 w-96 p-4 border border-gray-900 rounded">
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <h1>Bem-vindo, {user.email}!</h1>
            <p>Acesso autorizado (Autenticação OK)</p>
            <p>Sua role: {user.role}</p>
            <Button onClick={logout}>Sair</Button>
        </div>
    )
}