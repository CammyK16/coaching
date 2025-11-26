import { sql } from 'drizzle-orm';
import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export type User = typeof users.$inferSelect;
export type UserInsert = typeof users.$inferInsert;
export type Sightings = typeof sightings.$inferSelect;
export type Discussions = typeof discussions.$inferSelect;

export const users = sqliteTable('users', {
  uid: text('uid').notNull().primaryKey(),
  email: text('email').notNull().unique(),
  name: text("name").notNull(),
  password: text('password').notNull(),
  profile_picture: text('profile_picture'),
  created_at: text('created_at')
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
  facebook: text('facebook'),
  instagram: text('instagram'),
  x: text('x'),

});


export const sightings = sqliteTable('sightings', {
  sighting_id: integer('sighting_id').primaryKey({ autoIncrement: true }).notNull(),
  shape: text('shape').notNull(),
  country: text('country'),
  state: text('state'),
  city: text('city'),
  date: text('date'),
  time: text("time"),
  duration: text("duration"),
  description: text('description'),
  image: text('image').default('default'),
  likes: integer("likes"),
  dislikes: integer("dislikes"),
});


export const discussions = sqliteTable('discussions', {
  discussionID: integer('discussionID').primaryKey({ autoIncrement: true }).notNull(),
  uid: text('uid').notNull().references(() => users.uid, { onDelete: 'cascade' }),
  sightingID: integer('sighting_id').notNull().references(() => sightings.sighting_id, { onDelete: 'cascade' }),
  created_at: text('created_at')
    .notNull()
    .default(sql`CURRENT_TIMESTAMP`),
  text: text("text"),
});



export const schema = {
  users,
  sightings,
  discussions,
};
