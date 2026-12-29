-- CreateTable
CREATE TABLE "user" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(500) NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT,
    "role" VARCHAR(20) NOT NULL DEFAULT 'user',
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "user_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "zookeeper" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "userEmail" TEXT NOT NULL,

    CONSTRAINT "zookeeper_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "cat" (
    "id" SERIAL NOT NULL,
    "name" TEXT,
    "age" INTEGER,
    "isadopted" BOOLEAN,
    "favoriteToys" TEXT[],
    "nicknameForEnv" JSONB,
    "breedType" VARCHAR(20),
    "zookeeperId" INTEGER NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "cat_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "user_email_key" ON "user"("email");

-- AddForeignKey
ALTER TABLE "zookeeper" ADD CONSTRAINT "zookeeper_userEmail_fkey" FOREIGN KEY ("userEmail") REFERENCES "user"("email") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cat" ADD CONSTRAINT "cat_zookeeperId_fkey" FOREIGN KEY ("zookeeperId") REFERENCES "zookeeper"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
