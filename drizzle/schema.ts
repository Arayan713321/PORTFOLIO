import { date, index, pgTable, text, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core";

export const contactSubmissions = pgTable(
  "contact_submissions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    message: text("message").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("contact_submissions_created_at_idx").on(table.createdAt)],
);

export const siteViews = pgTable(
  "site_views",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    visitorHash: text("visitor_hash").notNull(),
    day: date("day").defaultNow().notNull(),
    path: text("path").notNull(),
    referrerHost: text("referrer_host"),
    country: text("country"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("site_views_visitor_day_uidx").on(table.visitorHash, table.day),
    index("site_views_day_idx").on(table.day),
    index("site_views_path_idx").on(table.path),
  ],
);

export const siteLikes = pgTable(
  "site_likes",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    visitorHash: text("visitor_hash").notNull().unique(),
    country: text("country"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("site_likes_created_at_idx").on(table.createdAt)],
);
