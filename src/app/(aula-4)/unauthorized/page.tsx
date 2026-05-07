'use client";'

import { useAuth } from "@/Context/aula-4/AuthContext";
import Link from "next/link";
export default function UnauthorizedPage() {
    const {user} =  useAuth();
    return (
        <div className="grid gap-y-4 w-96 p-4 border border-gray-900 rounded">
            <h1 className="text-3xl font-bold">Não autorizado!!</h1>
            {user ? 
                <p>Acesso não autorizado (Autorização NOK)</p>
                :
                <p>Acesso não autorizado (Autenticação NOK)</p>
            }
            {user?.role && <p>Sua role atual é: {user?.role}</p>}
            <Link href={"/login"} className="border border-blue-500 p-2 rounded cursor-pointer bg-blue-500 hover:bg-blue-900 text-white font-bold">Login</Link>
        </div>
    );
}