"use client"

import { supabase } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { useState } from "react"
import StarRating from "./star"

type Movie = {
    id : string
    title: string
    type: "movie" | "series"
    rating: number | null
}

export default function MovieItem({movie}: {movie: Movie}) {
    const router = useRouter()

    const [isEditing, setIsEditing] = useState(false)
    const [title, setTitle] = useState(movie.title)
    const [rating, setRating] = useState <number | null> (movie.rating)
    const [loading, setLoading] = useState(false)

    async function handleUpdate() {
        setLoading(true)

        await supabase
            .from("movies")
            .update({title, rating})
            .eq("id", movie.id)

        setLoading(false)
        setIsEditing(false)
        router.refresh()
    }

    async function handleDelete() {
        const confirmDelete = confirm("Delete this movie?")
        if (!confirmDelete) return

        await supabase
        .from("movies")
        .delete()
        .eq("id", movie.id)

        router.refresh()
    }
    return(
        <li className="border p-3 rounded space-y-2">
            {isEditing ? (
                <>
                    <input value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="border p-2 w-full"
                    />

                    <StarRating value={rating} onChange={setRating}/>
                    
                    <div className="flex gap-2">
                        <button onClick={handleUpdate}
                            disabled = {loading}
                            className="px-3 py-1 bg-black text-white rounded"
                        >
                            Save
                        </button>
                        <button onClick={() => setIsEditing(false)}
                            className="px-3 py-1 bg-black text-white rounded">
                            Cancel
                        </button>
                    </div>
                </>
            )
        : (
            <>
                <div className="font-semibold">{movie.title}</div>

                <div className="flex gap-1 text-yellow-400">
                    {[1,2,3,4,5].map((star) => (
                        <span key={star}>
                        {movie.rating && star <= movie.rating ? "★" : "☆"}
                        </span>
                    ))}
                </div>

                <div className="flex gap-2 text-sm">
                    <button onClick={() => setIsEditing(true)}
                        className="underline"
                    >
                        Edit
                    </button>
                    <button onClick={handleDelete}
                        className="text-red-600 underline"
                    >
                        Delete
                    </button>
                </div>
            </>
        )}
        </li>
    )
}