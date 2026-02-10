"use server"

import { supabase } from "@/lib/supabase/client"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { createSupabaseServer } from "./server"

export async function signUp(email:string, password:string) {
  const supabase = await createSupabaseServer()
  
  const { error } = await supabase.auth.signUp({
    email, 
    password
  })

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/", "layout")
  redirect("/")
}
export async function signIn(email: string, password: string) {
  const supabase = await createSupabaseServer()
  
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password
  })

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/", "layout")
  redirect("/")
}
   
export async function signOut() {
  const supabase = await createSupabaseServer()
  await supabase.auth.signOut()
  revalidatePath("/", "layout")
  redirect("/login")
}