"use client"

import { signIn } from "@/lib/supabase/auth"
import { supabase } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function LoginPage() {
   
    console.log("SUPABASE OBJECT:", supabase)
    console.log("SUPABASE AUTH:", supabase.auth)


    const router = useRouter()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState<string|null>(null)
    const [loading, setLoading] = useState(false)

    async function handleLogin(e:React.FormEvent) {
        e.preventDefault()
        setLoading(true)
        setError(null)

        const {error} = await signIn(email, password)

        if(error) {
            setError(error.message)
            setLoading(false)
            return
        }
        
        const session = await supabase.auth.getSession()
        console.log("SESSION AFTER LOGIN:", session)

        window.location.href = "/"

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
                    disabled= {loading}
                    className="bg-black text-white px-4 py-2 rounded w-full"
                >
                    {loading ? "Signing in..." : "Sign in"}
                </button>
            </form>

            {/*divider */}

            <div className="text-center text-sm text-gray-500 mt-4 mb-6">
                Don`t have an account?
            </div>

            <button onClick={() => router.push("/register")}
                className="border-gray-800 px-4 py-2 rounded w-full"
            >
                Sign Up
            </button>
        </main>
    )
}