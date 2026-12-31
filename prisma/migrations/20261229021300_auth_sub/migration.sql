-- Identidad en Nest por sub opaco de NextAuth (Neon).
-- email pasa a ser opcional (solo contacto/negocio, nunca viaja en tokens).
ALTER TABLE "user" ADD COLUMN "authSub" TEXT NOT NULL;
ALTER TABLE "user" ALTER COLUMN "email" DROP NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "user_authSub_key" ON "user"("authSub");

-- Zookeeper deja de referenciar user.email y pasa a referenciar user.id
ALTER TABLE "zookeeper" DROP CONSTRAINT "zookeeper_userEmail_fkey";
ALTER TABLE "zookeeper" DROP COLUMN "userEmail";
ALTER TABLE "zookeeper" ADD COLUMN "userId" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "zookeeper" ADD CONSTRAINT "zookeeper_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
