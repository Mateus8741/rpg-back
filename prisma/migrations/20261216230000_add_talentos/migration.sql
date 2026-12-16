-- CreateTable
CREATE TABLE "Talento" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "nivel" INTEGER NOT NULL,
    "heroId" TEXT NOT NULL,

    CONSTRAINT "Talento_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Talento" ADD CONSTRAINT "Talento_heroId_fkey" FOREIGN KEY ("heroId") REFERENCES "Hero"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
