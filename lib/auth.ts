import { betterAuth } from "better-auth";
import { Kysely } from "kysely";
import { PostgresJSDialect } from "kysely-postgres-js";
import { sql } from "./db";

const db = new Kysely({
  dialect: new PostgresJSDialect({
    postgres: sql,
  }),
});

export const auth = betterAuth({
  baseURL: "http://localhost:3000",
  secret: "super_secret_key_for_jeans_store_1234567890",
  database: {
    db,
    type: "postgres",
  },
  emailAndPassword: {
    enabled: true,
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        defaultValue: "USER",
        input: false,
      },
    },
  },
});
