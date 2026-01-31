/*
  Warnings:

  - You are about to alter the column `inputsJson` on the `Estimate` table. The data in that column could be lost. The data in that column will be cast from `String` to `Json`.
  - You are about to alter the column `resultJson` on the `Estimate` table. The data in that column could be lost. The data in that column will be cast from `String` to `Json`.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Estimate" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "email" TEXT,
    "inputsJson" JSONB NOT NULL,
    "resultJson" JSONB NOT NULL
);
INSERT INTO "new_Estimate" ("createdAt", "email", "id", "inputsJson", "resultJson") SELECT "createdAt", "email", "id", "inputsJson", "resultJson" FROM "Estimate";
DROP TABLE "Estimate";
ALTER TABLE "new_Estimate" RENAME TO "Estimate";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
