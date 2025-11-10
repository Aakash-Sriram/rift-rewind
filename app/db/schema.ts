import { pgTable, text, timestamp } from 'drizzle-orm/pg-core'

export const RiotProfiles = pgTable('riot_profiles', {
  userId: text('user_id').primaryKey().notNull(),
  gameName: text('game_name'),
  tagLine: text('tag_line'),
  createdAt: timestamp('create_ts').defaultNow().notNull(),
  puuid: text('puuid'),
  friends: text('friends').array().default([]).notNull()
})
