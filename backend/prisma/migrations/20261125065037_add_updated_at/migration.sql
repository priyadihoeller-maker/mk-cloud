
-- AlterTable
ALTER TABLE "Task"
ADD COLUMN "description" TEXT,
ADD COLUMN "updatedAt" TIMESTAMP(3);

-- Update existing records
UPDATE "Task"
SET "updatedAt" = CURRENT_TIMESTAMP
WHERE "updatedAt" IS NULL;

-- Make updatedAt required
ALTER TABLE "Task"
ALTER COLUMN "updatedAt" SET NOT NULL;
