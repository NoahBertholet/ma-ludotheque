import { eq } from 'drizzle-orm'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { updateGame } from '@/app/actions'
import GameForm from '@/components/GameForm'
import { db } from '@/db'
import { games } from '@/db/schema'

type EditGamePageProps = {
  params: Promise<{ id: string }>
}

export default async function EditGamePage({ params }: EditGamePageProps) {
  await connection()
  const id = Number((await params).id)
  if (!Number.isInteger(id)) notFound()

  const [game] = await db.select().from(games).where(eq(games.id, id))
  if (!game) notFound()

  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Modifier le game</h1>
      <GameForm
        action={updateGame.bind(null, game.id)}
        submitLabel="Enregistrer"
        game={game}
      />
    </>
  )
}
