import { PrismaClient } from '@prisma/client';

let prisma: PrismaClient | null = null;

// Only instantiate Prisma if we have a connection URL
if (process.env.DATABASE_URL) {
  try {
    prisma = new PrismaClient();
  } catch (error) {
    console.error('Prisma initialization failed:', error);
  }
} else {
  console.log('No DATABASE_URL found. API routes will use JSON file-based database fallback.');
}

export { prisma };
