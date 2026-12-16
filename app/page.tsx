import { asc } from 'drizzle-orm'
import Link from 'next/link'
import { connection } from 'next/server'
import GameMeta from '@/components/GameMeta'
import { db } from '@/db'
import { games } from '@/db/schema'

export default async function HomePage() {
  await connection()
  const allGames = await db.select().from(games).orderBy(asc(games.name))

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Ma Ludothèque</h1>
        <Link
          href="/jeux/new"
          className="rounded bg-slate-800 px-4 py-2 text-white hover:bg-slate-700"
        >
          Ajouter un jeu
        </Link>
      </div>
      {allGames.length === 0 ? (
        <p className="text-slate-500">Aucun jeu pour l’instant.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {allGames.map((game) => (
            <li key={game.id}>
              <article className="rounded border border-slate-200 bg-white p-4">
                <h2 className="text-lg font-semibold">
                  <Link href={`/jeux/${game.id}`} className="hover:underline">
                    {game.name}
                  </Link>
                </h2>
                <GameMeta
                  publisher={game.publisher}
                  maxPlayers={game.maxPlayers}
                  duration={game.duration}
                />
              </article>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
