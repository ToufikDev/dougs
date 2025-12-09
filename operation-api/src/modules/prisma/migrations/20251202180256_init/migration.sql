-- CreateTable
CREATE TABLE "comapnies" (
    "id" SERIAL NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "comapnies_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "balance_points" (
    "id" SERIAL NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "balance" DOUBLE PRECISION NOT NULL,
    "company_id" INTEGER,

    CONSTRAINT "balance_points_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "movements" (
    "id" SERIAL NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "label" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "provider_name" TEXT NOT NULL,
    "provider_id" TEXT NOT NULL,
    "company_id" INTEGER,

    CONSTRAINT "movements_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "balance_status" (
    "id" SERIAL NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "code" TEXT DEFAULT 'PENDING',
    "message" TEXT DEFAULT 'Validation requise',
    "balance_point_id" INTEGER,

    CONSTRAINT "balance_status_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "comapnies_name_key" ON "comapnies"("name");

-- AddForeignKey
ALTER TABLE "balance_points" ADD CONSTRAINT "balance_points_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "comapnies"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "movements" ADD CONSTRAINT "movements_company_id_fkey" FOREIGN KEY ("company_id") REFERENCES "comapnies"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "balance_status" ADD CONSTRAINT "balance_status_balance_point_id_fkey" FOREIGN KEY ("balance_point_id") REFERENCES "balance_points"("id") ON DELETE SET NULL ON UPDATE CASCADE;
