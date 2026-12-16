type GameFormProps = {
  action: (formData: FormData) => Promise<void>
  submitLabel: string
  game?: {
    name: string
    publisher: string
    maxPlayers: number
    duration: number
    rules: string
  }
}

export default function GameForm({ action, submitLabel, game }: GameFormProps) {
  return (
    <form action={action} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="name" className="font-medium">
          Nom
        </label>
        <input
          id="name"
          name="name"
          defaultValue={game?.name}
          required
          className="rounded border border-slate-300 px-3 py-2"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="publisher" className="font-medium">
          Éditeur
        </label>
        <input
          id="publisher"
          name="publisher"
          defaultValue={game?.publisher}
          required
          className="rounded border border-slate-300 px-3 py-2"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="maxPlayers" className="font-medium">
          Joueurs maximum
        </label>
        <input
          id="maxPlayers"
          name="maxPlayers"
          type="number"
          defaultValue={game?.maxPlayers}
          required
          className="rounded border border-slate-300 px-3 py-2"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="duration" className="font-medium">
          Durée (minutes)
        </label>
        <input
          id="duration"
          name="duration"
          type="number"
          defaultValue={game?.duration}
          required
          className="rounded border border-slate-300 px-3 py-2"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="rules" className="font-medium">
          Règles en bref
        </label>
        <textarea
          id="rules"
          name="rules"
          rows={5}
          defaultValue={game?.rules}
          required
          className="rounded border border-slate-300 px-3 py-2"
        />
      </div>
      <button
        type="submit"
        className="self-start rounded bg-slate-800 px-4 py-2 text-white hover:bg-slate-700"
      >
        {submitLabel}
      </button>
    </form>
  )
}
