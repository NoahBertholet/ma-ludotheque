type GameMetaProps = {
  publisher: string
  maxPlayers: Number
  createdAt: Date
}

export default function GameMeta({
  publisher,
  maxPlayers,
  createdAt,
}: GameMetaProps) {
  return (
    <p className="text-sm text-slate-500">
      {publisher} · ajouté le{' '}
      <time dateTime={createdAt.toISOString()}>
        {createdAt.toLocaleDateString('fr-BE')}
      </time>
    </p>
  )
}
