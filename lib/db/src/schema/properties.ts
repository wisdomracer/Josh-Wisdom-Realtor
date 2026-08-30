import { integer, numeric, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const propertySignalType = pgEnum("property_signal_type", [
  "foreclosure",
  "tax_delinquent",
  "code_violation"
]);

export const propertyStatus = pgEnum("property_status", [
  "new",
  "researching",
  "qualified",
  "archived"
]);

export const properties = pgTable("properties", {
  id: uuid("id").primaryKey().defaultRandom(),
  externalId: text("external_id").notNull().unique(),
  address: text("address").notNull(),
  city: text("city").notNull().default("Houston"),
  county: text("county").notNull(),
  postalCode: text("postal_code"),
  signalType: propertySignalType("signal_type").notNull(),
  status: propertyStatus("status").notNull().default("new"),
  estimatedValue: numeric("estimated_value", { precision: 12, scale: 2 }),
  estimatedDebt: numeric("estimated_debt", { precision: 12, scale: 2 }),
  estimatedEquity: numeric("estimated_equity", { precision: 12, scale: 2 }),
  eventDate: timestamp("event_date", { withTimezone: true }),
  ownerName: text("owner_name"),
  ownerMailingAddress: text("owner_mailing_address"),
  leadScore: integer("lead_score").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow()
});
