type GameMetaProps = {
  publisher: string
  maxPlayers: number
  duration: number
}

export default function GameMeta({
  publisher,
  maxPlayers,
  duration,
}: GameMetaProps) {
  return (
    <p className="text-sm text-slate-500">
      {publisher} · {maxPlayers} joueurs max · {duration} min
    </p>
  )
}
