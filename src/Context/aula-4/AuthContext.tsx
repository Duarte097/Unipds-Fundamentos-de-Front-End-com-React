"use client";

import { createContext, useContext, useState, useEffect } from "react";
import Cookies from "js-cookie";
import {decodeJwt} from "jose";
import {useRouter} from "next/navigation";

export type User = {
    email: string;
    role: "user" | "admin";
}
type AuthContextType = {
    user: User | null;
    token: string | null;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
};

const AuthContext = createContext({} as AuthContextType);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);

    const router = useRouter();

    useEffect(() => {
        const savedToken = Cookies.get("token");

        if (savedToken){
            const {email, role} = decodeJwt(savedToken) as unknown as User;
            setUser({ email, role });
            setToken(savedToken);
        }
    }, []);

    const login = async (email: string, password: string) => {
       const res = await fetch("/api/auth", {
           method: "POST",
            body: JSON.stringify({email, password}),
        });

       const data = await res.json();

       if (res.ok && data.token){
           const {email, role} = decodeJwt(data.token) as unknown as User;
           setUser({ email, role });
           setToken(data.token);
           Cookies.set("token", data.token, {
               expires: 1, // Expira em 1 dia
               path: "/",
           });
           router.push("/"); // Redireciona para a home após o login
       }else {
           throw new Error(data.message);
       }
    };

    const logout = () => {
       setUser(null);
       setToken(null);
       Cookies.remove("token");
       router.push("/login");
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
