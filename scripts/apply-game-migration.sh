#!/bin/bash
# Apply matching game migration manually
# Run with: sudo bash scripts/apply-game-migration.sh
# Or fix permissions first: sudo chown $USER:$USER prisma/dev.db

set -e
cd "$(dirname "$0")/.."
DB_PATH="prisma/dev.db"

# Check if inGameProfile column exists
if sqlite3 "$DB_PATH" "PRAGMA table_info(Bot);" | grep -q "inGameProfile"; then
  echo "inGameProfile column already exists"
else
  echo "Adding inGameProfile to Bot table..."
  sqlite3 "$DB_PATH" 'ALTER TABLE "Bot" ADD COLUMN "inGameProfile" INTEGER NOT NULL DEFAULT 0;'
fi

# Check if GameSwipe table exists
if sqlite3 "$DB_PATH" ".tables" | grep -q "GameSwipe"; then
  echo "GameSwipe table already exists"
else
  echo "Creating GameSwipe table..."
  sqlite3 "$DB_PATH" '
CREATE TABLE "GameSwipe" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "botId" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE,
    FOREIGN KEY ("botId") REFERENCES "Bot" ("id") ON DELETE CASCADE
);
CREATE UNIQUE INDEX "GameSwipe_userId_botId_key" ON "GameSwipe"("userId", "botId");
'
fi

echo "Migration complete."
