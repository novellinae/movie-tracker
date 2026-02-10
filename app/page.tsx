import AddMovieForm from "@/components/movieform";
import MovieItem from "@/components/movieItem";
import { supabase } from "@/lib/supabase/client";
import { createSupabaseServer } from "@/lib/supabase/server";
import { redirect } from "next/navigation"

export default async function Home() {
  const supabase = await createSupabaseServer()

  const {data: {user},} = await supabase.auth.getUser()
  if(!user){
    redirect("/login")
  }

  
  const {data : movies, error} = await supabase
   .from("movies")
   .select("*")
  if (error){
    return <pre>{JSON.stringify(error, null, 2)}</pre>
  }
  return (
    <main className="p-6">
      <AddMovieForm />
      <h1 className="text-2xl font-bold mt-5">My Watched Movies</h1>
      <ul className="mt-4 space-y-2">
        {movies?.map((movie) => (
          <MovieItem key= {movie.id} movie={movie} />
        ))}
      </ul>
    </main>
    
  );
}
