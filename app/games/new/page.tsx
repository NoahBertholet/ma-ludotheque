import GameForm from '@/components/GameForm'
import { createGame } from '@/app/actions'

export default function NewGamePage() {
  return (
    <>
      <h1 className="mb-6 text-2xl font-bold">Ajouter un Game</h1>
      <GameForm action={createGame} submitLabel="Ajouter" />
    </>
  )
}
