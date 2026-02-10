"use client"

import { signIn } from "@/lib/supabase/auth"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function LoginPage() {
    const router = useRouter()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState<string|null>(null)
    const [loading, setLoading] = useState(false)

    async function handleLogin(e:React.FormEvent) {
        e.preventDefault()
        setLoading(true)
        setError(null)

        try {
            const result = await signIn(email, password)

            if(result?.error) {
                setError(result.error)
                setLoading(false)
            }
            // If no error, redirect happens in the server action
        } catch (error) {
            // Redirect throws an error in Next.js - this is expected
            // Don't set loading to false here
        }
    }

    return(
        <main className="p-6 max-w-md mx-auto">
            <h1 className="text-xl font-bold mb-4">Login</h1>
            <form onSubmit={handleLogin} className="space-y-4">
                <input type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) =>setEmail(e.target.value)}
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

                <button type="submit"
                    disabled={loading}
                    className="bg-black text-white px-4 py-2 rounded w-full"
                >
                    {loading ? "Signing in..." : "Sign in"}
                </button>
            </form>

            <div className="text-center text-sm text-gray-500 mt-4 mb-6">
                Don t have an account?
            </div>

            <button onClick={() => router.push("/register")}
                className="border border-gray-800 px-4 py-2 rounded w-full"
            >
                Sign Up
            </button>
        </main>
    )
}