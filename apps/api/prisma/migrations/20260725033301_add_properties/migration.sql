/*
  Warnings:

  - The values [ADMIN,MANAGER,EMPLOYEE] on the enum `UserRole` will be removed. If these variants are still used in the database, this will fail.

*/
-- CreateEnum
CREATE TYPE "PropertyType" AS ENUM ('APARTMENT', 'HOUSE', 'VILLA', 'PLOT', 'COMMERCIAL');

-- CreateEnum
CREATE TYPE "PropertyStatus" AS ENUM ('AVAILABLE', 'SOLD', 'RENTED');

-- AlterEnum
BEGIN;

CREATE TYPE "UserRole_new" AS ENUM ('SUPER_ADMIN', 'ADMIN', 'AGENT', 'CUSTOMER');

ALTER TABLE "public"."User"
ALTER COLUMN "role" DROP DEFAULT;

ALTER TABLE "public"."User"
ALTER COLUMN "role" TYPE "UserRole_new"
USING (
  CASE
    WHEN "role"::text = 'EMPLOYEE' THEN 'AGENT'
    WHEN "role"::text = 'MANAGER' THEN 'AGENT'
    WHEN "role"::text = 'ADMIN' THEN 'ADMIN'
    WHEN "role"::text = 'SUPER_ADMIN' THEN 'SUPER_ADMIN'
    ELSE 'CUSTOMER'
  END
)::"UserRole_new";

ALTER TYPE "UserRole" RENAME TO "UserRole_old";

ALTER TYPE "UserRole_new" RENAME TO "UserRole";

DROP TYPE "UserRole_old";

ALTER TABLE "public"."User"
ALTER COLUMN "role" SET DEFAULT 'CUSTOMER';

COMMIT;

-- AlterTable
ALTER TABLE "User" ALTER COLUMN "role" SET DEFAULT 'CUSTOMER';

-- CreateTable
CREATE TABLE "Property" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "location" TEXT NOT NULL,
    "type" "PropertyType" NOT NULL,
    "status" "PropertyStatus" NOT NULL DEFAULT 'AVAILABLE',
    "bedrooms" INTEGER,
    "bathrooms" INTEGER,
    "area" DOUBLE PRECISION,
    "images" TEXT[],
    "agentId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Property_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Property" ADD CONSTRAINT "Property_agentId_fkey" FOREIGN KEY ("agentId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
