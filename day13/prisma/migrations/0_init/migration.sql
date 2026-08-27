-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE
    "assignment" (
        "id" SERIAL NOT NULL,
        "ticket_id" INTEGER NOT NULL,
        "user_id" INTEGER NOT NULL,
        CONSTRAINT "assignment_pkey" PRIMARY KEY ("id")
    );

-- CreateTable
CREATE TABLE
    "catogories" (
        "id" SERIAL NOT NULL,
        "name" VARCHAR(20) NOT NULL,
        "description" TEXT,
        CONSTRAINT "catogories_pkey" PRIMARY KEY ("id")
    );

-- CreateTable
CREATE TABLE
    "customers" (
        "id" SERIAL NOT NULL,
        "name" VARCHAR(20) NOT NULL,
        "email" VARCHAR(20),
        CONSTRAINT "customers_pkey" PRIMARY KEY ("id")
    );

-- CreateTable
CREATE TABLE
    "status_history" (
        "id" SERIAL NOT NULL,
        "ticket_id" INTEGER NOT NULL,
        "status" VARCHAR(20) NOT NULL,
        "changed_by" INTEGER NOT NULL,
        "changed_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT "status_history_pkey" PRIMARY KEY ("id")
    );

-- CreateTable
CREATE TABLE
    "ticket" (
        "id" INTEGER NOT NULL,
        "customers_id" INTEGER NOT NULL,
        "catogory_id" INTEGER NOT NULL,
        "title" VARCHAR(20) NOT NULL,
        "description" TEXT NOT NULL,
        "status" VARCHAR(20) NOT NULL,
        "priority" VARCHAR(20) NOT NULL,
        CONSTRAINT "ticket_pkey" PRIMARY KEY ("id")
    );

-- CreateTable
CREATE TABLE
    "ticketdata" (
        "id" INTEGER NOT NULL,
        "description" TEXT NOT NULL,
        "complete" BOOLEAN NOT NULL,
        CONSTRAINT "ticketdata_pkey" PRIMARY KEY ("id")
    );

-- CreateTable
CREATE TABLE
    "users" (
        "id" SERIAL NOT NULL,
        "name" VARCHAR(20) NOT NULL,
        "email" VARCHAR(20) NOT NULL,
        "role" VARCHAR(10) NOT NULL,
        CONSTRAINT "users_pkey" PRIMARY KEY ("id")
    );

-- CreateIndex
CREATE UNIQUE INDEX "customers_email_key" ON "customers" ("email");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users" ("email");

-- AddForeignKey
ALTER TABLE "assignment" ADD CONSTRAINT "assignment_ticket_id_fkey" FOREIGN KEY ("ticket_id") REFERENCES "ticket" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "assignment" ADD CONSTRAINT "assignment_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "status_history" ADD CONSTRAINT "status_history_changed_by_fkey" FOREIGN KEY ("changed_by") REFERENCES "users" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "status_history" ADD CONSTRAINT "status_history_ticket_id_fkey" FOREIGN KEY ("ticket_id") REFERENCES "ticket" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "ticket" ADD CONSTRAINT "ticket_catogory_id_fkey" FOREIGN KEY ("catogory_id") REFERENCES "catogories" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "ticket" ADD CONSTRAINT "ticket_customers_id_fkey" FOREIGN KEY ("customers_id") REFERENCES "customers" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION;