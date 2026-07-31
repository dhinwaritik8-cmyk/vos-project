-- AlterTable
ALTER TABLE "Plot" ADD COLUMN     "propertyId" TEXT;

-- AddForeignKey
ALTER TABLE "Plot" ADD CONSTRAINT "Plot_propertyId_fkey" FOREIGN KEY ("propertyId") REFERENCES "Property"("id") ON DELETE SET NULL ON UPDATE CASCADE;
