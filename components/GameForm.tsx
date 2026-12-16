type GameFormProps = {
  action: (formData: FormData) => Promise<void>
  submitLabel: string
  game?: { name: string; publisher: string; maxPlayers: number; rules: string }
}

export default function GameForm({ action, submitLabel, game }: GameFormProps) {
  return (
    <form action={action} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="title" className="font-medium">
          Titre
        </label>
        <input
          id="title"
          name="title"
          defaultValue={game?.name}
          required
          className="rounded border border-slate-300 px-3 py-2"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="director" className="font-medium">
          Réalisateur
        </label>
        <input
          id="director"
          name="director"
          defaultValue={game?.publisher}
          required
          className="rounded border border-slate-300 px-3 py-2"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="year" className="font-medium">
          Année de sortie
        </label>
        <input
          id="year"
          name="year"
          type="number"
          defaultValue={game?.maxPlayers}
          required
          className="rounded border border-slate-300 px-3 py-2"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="review" className="font-medium">
          Avis
        </label>
        <textarea
          id="review"
          name="review"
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
