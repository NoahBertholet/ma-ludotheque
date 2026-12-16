'use server'

import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { db } from '@/db'
import { games } from '@/db/schema'
import { duration } from 'drizzle-orm/gel-core'

function readGameForm(formData: FormData) {
  return {
    name: String(formData.get('name')),
    publisher: String(formData.get('publisher')),
    maxPlayers: Number(formData.get('maxPlayers')),
    duration: Number(formData.get('duration')),
    rules: String(formData.get('rules')),
  }
}

export async function createGame(formData: FormData) {
  await db.insert(games).values(readGameForm(formData))

  revalidatePath('/')
  redirect('/')
}

export async function updateGame(id: number, formData: FormData) {
  await db.update(games).set(readGameForm(formData)).where(eq(games.id, id))

  revalidatePath('/')
  revalidatePath(`/games/${id}`)
  redirect(`/games/${id}`)
}

export async function deleteGame(id: number) {
  await db.delete(games).where(eq(games.id, id))

  revalidatePath('/')
  redirect('/')
}
