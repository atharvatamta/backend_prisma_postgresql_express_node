import { PrismaClient } from "../generated/prisma/index.js";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaNeon } from "@prisma/adapter-neon";
import { Pool } from "@neondatabase/serverless";
import "dotenv/config";

//prisma client does type definition and autocompletion
const connectionString = `${process.env.DATABASE_URL}`
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({
  adapter,
  log:
    process.env.NODE_ENV === "development" 
    ? ["query", "error", "warn"]
    : ["error"]
});

const connectDB = async () => {
  try {
    await prisma.$connect();
    console.log("database connected via prisma");
  } catch (error) {
    console.log("database error connection", error.message);
    process.exit(1); // stop nodejs app and tell system it ended because of an error
  }
};
const disconnectDB = async () => {
  await prisma.$disconnect();
};

export { prisma, connectDB, disconnectDB };
