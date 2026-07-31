-- DropIndex
DROP INDEX "RefreshToken_token_key";

-- CreateIndex
CREATE INDEX "RefreshToken_userId_idx" ON "RefreshToken"("userId");
