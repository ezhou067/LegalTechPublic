import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const TEAM_MEMBERS = [
  {
    name: "Maya Okafor",
    title: "Real Estate Lawyer",
    email: "maya.okafor@closeline.example",
    bio: "Maya has closed over 800 residential real estate transactions and focuses on purchases and sales.",
  },
  {
    name: "Daniel Petrov",
    title: "Real Estate Lawyer",
    email: "daniel.petrov@closeline.example",
    bio: "Daniel specializes in refinances and title transfers, including estate and family ownership changes.",
  },
  {
    name: "Priya Nandakumar",
    title: "Real Estate Lawyer",
    email: "priya.nandakumar@closeline.example",
    bio: "Priya handles purchases, sales, and complex multi-party closings.",
  },
];

async function main() {
  for (const member of TEAM_MEMBERS) {
    await prisma.teamMember.upsert({
      where: { email: member.email },
      update: member,
      create: member,
    });
  }
  console.log(`Seeded ${TEAM_MEMBERS.length} team members.`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
