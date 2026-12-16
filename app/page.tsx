import { desc } from 'drizzle-orm'
import Link from 'next/link'
import { connection } from 'next/server'
import GameMeta from '@/components/GameMeta'
import { db } from '@/db'
import { games } from '@/db/schema'

export default async function HomePage() {
  await connection()
  const allGames = await db.select().from(games).orderBy(desc(games.createdAt))

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Ma Gameothèque</h1>
        <Link
          href="/games/new"
          className="rounded bg-slate-800 px-4 py-2 text-white hover:bg-slate-700"
        >
          Ajouter un game
        </Link>
      </div>
      {allGames.length === 0 ? (
        <p className="text-slate-500">Aucun game pour l’instant.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {allGames.map((game) => (
            <li key={game.id}>
              <article className="rounded border border-slate-200 bg-white p-4">
                <h2 className="text-lg font-semibold">
                  <Link href={`/games/${game.id}`} className="hover:underline">
                    {game.name}
                  </Link>
                </h2>
                <GameMeta
                  publisher={game.publisher}
                  maxPlayers={game.maxPlayers}
                  createdAt={game.createdAt}
                />
                <p className="mt-2 line-clamp-2">{game.rules}</p>
              </article>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
