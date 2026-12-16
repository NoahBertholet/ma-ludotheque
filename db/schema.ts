import { integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'

export const games = pgTable('games', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  publisher: text('publisher').notNull(),
  maxPlayers: integer('max_players').notNull(),
  duration: integer('duration').notNull(),
  rules: text('rules').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
})
