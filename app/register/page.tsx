"use client"

import { signUp } from "@/lib/supabase/auth"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function RegisterPage() {
    const router = useRouter()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState<string|null>(null)
    const [loading, setLoading] = useState(false)

    async function handleRegister(e:React.FormEvent) {
        e.preventDefault()
        setLoading(true)
        setError(null)

        const result = await signUp(email, password)

        if(result?.error) {
            setError(result.error)
            setLoading(false)
        }
        
    }

    return (
        <main className="p-6 max-w-md mx-auto">
            <h1 className="text-xl font-bold mb-4">Register</h1>
            <form onSubmit={handleRegister} className="space-y-4">
                <input type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border p-2 w-full"
                    required
                />

                <input type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="border p-2 w-full"
                    required
                />

                {error && <p className="text-red-500">{error}</p>}

                <button 
                    type="submit"
                    disabled={loading}
                    className="bg-black text-white px-4 py-2 rounded w-full"
                >
                    {loading ? "Registering..." : "Register"}
                </button>
            </form>
        </main>
    )
}