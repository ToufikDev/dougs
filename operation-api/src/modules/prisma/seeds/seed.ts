import { PrismaClient } from '~modules/prisma/generated/prisma/client';
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'
import { DATA_SET } from "./dataset";

const pool = new Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)

const prisma = new PrismaClient({ 
  log: ['query', 'info'],
  adapter 
})

export async function seed() {
    for (const { name, balance_points, movements } of DATA_SET) {
        const account = await prisma.company.create({
            data: {
                name,
                balance_points: {
                    create: balance_points.map(({ date, balance }) => ({ date: new Date(date), balance, balance_status: {create: {}} }))
                },
                movements: {
                    create: movements.map((movement) => serializeMovement(movement))
                }
            }
        });
        console.log(`Created account with id: ${account.id} and name: ${account.name}`);
    }

    // console.log({ post1, post2 });
}

function serializeMovement({ date, amount, label, provider_id, provider_name }) {
    return { date: new Date(date), amount, label, provider_id: provider_id.toString(), provider_name }
}

// execute the main function
seed()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        // close Prisma Client at the end
        await prisma.$disconnect();
    });

