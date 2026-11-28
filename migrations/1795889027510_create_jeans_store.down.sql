-- Rollback: create_jeans_store
-- Created: 2026-11-28T18:03:47.512Z

-- Write your rollback SQL here
DROP TABLE IF EXISTS cart_items;
DROP TABLE IF EXISTS jeans;
DROP TABLE IF EXISTS "verification";
DROP TABLE IF EXISTS "account";
DROP TABLE IF EXISTS "session";
DROP TABLE IF EXISTS "user";
