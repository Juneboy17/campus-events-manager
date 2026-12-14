
require("dotenv").config();

const prisma = require("../lib/prisma");

async function main() {
  const email = process.argv[2]?.trim().toLowerCase();

  if (!email) {
    console.log("Usage: node scripts/make-admin.js email@example.com");
    process.exitCode = 1;
    return;
  }

  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) {
    console.log("User not found. Register the account first.");
    return;
  }

  if (user.role === "ADMIN") {
    console.log("This user is already an admin.");
    return;
  }

  const updatedUser = await prisma.user.update({
    where: { email },
    data: { role: "ADMIN" },
    select: {
      id: true,
      name: true,
      email: true,
      role: true
    }
  });

  console.log("Admin account created successfully:");
  console.log(updatedUser);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
