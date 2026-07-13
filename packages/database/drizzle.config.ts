import type { Config } from "drizzle-kit";

const DEFAULT_DATABASE_URL = "postgresql://postgres:local_dev_secret@localhost:5432/statsphere";

export default {
  schema: "./src/schema.ts",
  out: "./drizzle",
  // Specify PostgreSQL as the database driver
  driver: "pg",
  dbCredentials: {
    connectionString: process.env.DATABASE_URL || DEFAULT_DATABASE_URL,
  },
} satisfies Config;
