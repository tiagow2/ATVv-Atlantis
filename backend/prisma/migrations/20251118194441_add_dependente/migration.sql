/*
  Warnings:

  - You are about to drop the column `titular_id` on the `Cliente` table. All the data in the column will be lost.

*/
-- CreateTable
CREATE TABLE "Dependente" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nome" TEXT NOT NULL,
    "nomeSocial" TEXT,
    "dataNascimento" DATETIME NOT NULL,
    "dataCadastro" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endereco" TEXT,
    "telefones" TEXT,
    "documentos" TEXT,
    "titularId" TEXT NOT NULL,
    CONSTRAINT "Dependente_titularId_fkey" FOREIGN KEY ("titularId") REFERENCES "Cliente" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Cliente" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nome" TEXT NOT NULL,
    "nomeSocial" TEXT,
    "dataNascimento" DATETIME NOT NULL,
    "dataCadastro" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "enderecoId" TEXT,
    CONSTRAINT "Cliente_enderecoId_fkey" FOREIGN KEY ("enderecoId") REFERENCES "Endereco" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Cliente" ("dataCadastro", "dataNascimento", "enderecoId", "id", "nome", "nomeSocial") SELECT "dataCadastro", "dataNascimento", "enderecoId", "id", "nome", "nomeSocial" FROM "Cliente";
DROP TABLE "Cliente";
ALTER TABLE "new_Cliente" RENAME TO "Cliente";
CREATE UNIQUE INDEX "Cliente_enderecoId_key" ON "Cliente"("enderecoId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
