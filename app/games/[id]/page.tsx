import { eq } from 'drizzle-orm'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { deleteGame } from '@/app/actions'
import GameMeta from '@/components/GameMeta'
import { db } from '@/db'
import { games } from '@/db/schema'

type GamePageProps = {
  params: Promise<{ id: string }>
}

export default async function GamePage({ params }: GamePageProps) {
  await connection()
  const id = Number((await params).id)
  if (!Number.isInteger(id)) notFound()

  const [Game] = await db.select().from(games).where(eq(games.id, id))
  if (!Game) notFound()

  return (
    <article>
      <h1 className="text-2xl font-bold">{Game.name}</h1>
      <GameMeta
        publisher={Game.publisher}
        maxPlayers={Game.maxPlayers}
        createdAt={Game.createdAt}
      />
      <p className="mt-4 whitespace-pre-line">{Game.rules}</p>
      <div className="mt-6 flex gap-3">
        <Link
          href={`/Games/${Game.id}/edit`}
          className="rounded border border-slate-300 px-4 py-2 hover:bg-slate-100"
        >
          Modifier
        </Link>
        <form action={deleteGame.bind(null, Game.id)}>
          <button
            type="submit"
            className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-500"
          >
            Supprimer
          </button>
        </form>
      </div>
    </article>
  )
}
