import { boolean, index, integer, pgTable, text, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

export const links = pgTable("links", {
	id: uuid("id").defaultRandom().primaryKey(),
	short_code: varchar("short_code", { length: 16 }).notNull().unique(),
	target_url: text("target_url").notNull(),
	owner_id: text("owner_id").notNull(),
	created_at: timestamp("created_at", {
		mode: "date",
		withTimezone: true,
	}).defaultNow().notNull(),
	expires_at: timestamp("expires_at", {
		mode: "date",
		withTimezone: true,
	}),
	clicks: integer("clicks").default(0).notNull(),
	is_active: boolean("is_active").default(true).notNull(),
}, (table) => [
	index("links_owner_id_idx").on(table.owner_id),
]);

// Small helper types (optional)
export type Link = typeof links.$inferSelect;
export type NewLink = typeof links.$inferInsert;

