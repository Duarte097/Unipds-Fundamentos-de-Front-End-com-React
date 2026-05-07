import { NextResponse } from 'next/server'
import {SignJWT} from 'jose'
import {User} from "@/Context/aula-4/AuthContext";

const secret = new TextEncoder().encode(process.env.JWT_SECRET);
const alg = process.env.JWT_ALGORITHM!;
const fakeUsers = [
    { email: 'leonardo', password: '123456', role: 'admin' },
    { email: 'maria', password: 'abcdef', role: 'user' },
]
export async function POST(req: Request) {
    const { email, password } = await req.json()

    if (fakeUsers.includes(email)) {
        if (password === '123456') {
            const user: User = { email, role: email.split("@")[0] };
            //const token = jwt.sign(user, process.env.JWT_SECRET!, { expiresIn: '1h' })
    const foundUser = fakeUsers.find(user => user.email === email);

    if (foundUser) {
        if (password === foundUser.password) {
            const user: User = { email: foundUser.email, role: foundUser.role as User['role'] };

            const token = await new SignJWT(user)
                .setProtectedHeader({ alg })
                .setExpirationTime('1h')
                .sign(secret)

            const response = NextResponse.json({ user })
            // Retornando o token no corpo da resposta para o AuthContext usar
            return NextResponse.json({ token })

            response.cookies.set('token', token, {
                httpOnly: true,
                secure: true,
                path: '/',
                maxAge: 60 * 60, // 1 hora
            })

            return response
        }else {
            return NextResponse.json({ message: 'Senha incorreta' }, { status: 401 })
        }
    }else  {
        return NextResponse.json({ message: 'Usuario não encontrado' }, { status: 401 })
    }

    return NextResponse.json({ message: 'Credenciais inválidas' }, { status: 401 })

}