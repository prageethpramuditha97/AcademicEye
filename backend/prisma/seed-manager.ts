
import "dotenv/config";
import bcrypt from "bcrypt";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { Pool } from "pg";
import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not defined");
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const rl = readline.createInterface({ input: stdin, output: stdout });

async function main() {
  try {
    const username = (await rl.question("Manager username: ")).trim();
    const email = (await rl.question("Manager email: ")).trim();
    const password = await rl.question("Manager password: ");

    if (!username || !email || !password) {
      throw new Error("All fields are required");
    }

    if (password.length < 10) {
      throw new Error("Password must contain at least 10 characters");
    }

    const existingUser = await prisma.staffUser.findFirst({
      where: {
        OR: [{ username }, { email }],
      },
    });

    if (existingUser) {
      throw new Error("Username or email already exists");
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const manager = await prisma.staffUser.create({
      data: {
        username,
        email,
        passwordHash,
        role: "MANAGER",
        isActive: true,
      },
    });

    console.log("\nManager account created successfully!");
    console.log("Username:", manager.username);
    console.log("Email:", manager.email);
    console.log("Role:", manager.role);
  } finally {
    rl.close();
    await prisma.$disconnect();
    await pool.end();
  }
}

main().catch((error) => {
  console.error("Manager creation failed:", error.message);
  process.exitCode = 1;
});
