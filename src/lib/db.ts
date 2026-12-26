import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
const cache = globalThis as typeof globalThis & { prayasDb?: PrismaClient };
export function getDb() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is missing");
  return (cache.prayasDb ??= new PrismaClient({
    adapter: new PrismaPg({ connectionString }),
  }));
}
