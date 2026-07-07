const prisma = require('./database/db');

async function main() {
  await prisma.$connect();
  console.log('Prisma connected');
  await prisma.$disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
