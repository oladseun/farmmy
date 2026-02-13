-- CreateEnum
CREATE TYPE "FlockType" AS ENUM ('BROILER', 'LAYER', 'BREEDER');

-- CreateEnum
CREATE TYPE "FlockStatus" AS ENUM ('ACTIVE', 'SOLD', 'ARCHIVED');

-- CreateTable
CREATE TABLE "Flock" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" "FlockType" NOT NULL,
    "breed" TEXT,
    "initialCount" INTEGER NOT NULL,
    "currentCount" INTEGER NOT NULL,
    "ageInWeeks" INTEGER NOT NULL DEFAULT 0,
    "placementDate" TIMESTAMP(3) NOT NULL,
    "status" "FlockStatus" NOT NULL DEFAULT 'ACTIVE',
    "imageUrl" TEXT,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Flock_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Flock" ADD CONSTRAINT "Flock_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
