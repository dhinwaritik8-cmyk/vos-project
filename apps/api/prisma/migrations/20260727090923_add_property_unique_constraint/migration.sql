/*
  Warnings:

  - A unique constraint covering the columns `[projectId,title]` on the table `Property` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Property_projectId_title_key" ON "Property"("projectId", "title");
