import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const healthCheck = await prisma.healthCheck.upsert({
    where: { id: 1 },
    update: {},
    create: {
      status: "ok",
    },
  });

  console.log("Seeded HealthCheck:", healthCheck);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
