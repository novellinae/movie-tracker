"use client"

import { supabase } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { useState } from "react"
import StarRating from "./star"

export default function AddMovieForm() {
    const router = useRouter()

    const [title, setTitle] = useState("")
    const [type, setType] = useState<"movie" | "series">("movie")
    const [rating, setRating] = useState<number|null> (null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string|null> (null)

    async function handleSubmit(e:React.FormEvent) {
        e.preventDefault()
        setLoading(true)
        setError(null)
        
        const{
            data: {user},
        } = await supabase.auth.getUser()

        await supabase.from("movies").insert({
            title,
            type,
            rating,
            user_id: user!.id,
        })

        if(!error){
            setTitle("")
            setRating(null)
            router.refresh()
        }

        setLoading(false)
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4 border p-4 rounded">
            <h2 className="font-semibold text-lg">Add Movie / Series</h2>

            <input type="text" placeholder="Title" value={title} 
                onChange={(e) => setTitle(e.target.value)}
                className="border p-2 w-full"
                required
            />

            <select value={type} onChange={(e) => setType(e.target.value as "movie" | "series")}
                className="border p-2 w-full"
            >
                <option value="movie">Movie</option>
                <option value="series">Series</option>
            </select>

            <StarRating value={rating} onChange={setRating} />

            {error && <p className="text-red-500">{error}</p>}

            <button type="submit"
                disabled = {loading}
                className="bg-black text-white px-4 py-2 rounded"
            >
                {loading ? "Saving..." : "Save"}
            </button>
        </form>
    )
}