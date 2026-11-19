// src/lib/prisma.ts
import { PrismaClient } from '@prisma/client';

// Single PrismaClient instance for the whole app (avoid too many connections)
let prisma: PrismaClient;
if (process.env.NODE_ENV === 'production') {
  prisma = new PrismaClient();
} else {
  // In dev we reuse the global variable to keep the same client across HMR reloads
  // @ts-ignore
  if (!global.__prisma) {
    // @ts-ignore
    global.__prisma = new PrismaClient();
  }
  // @ts-ignore
  prisma = global.__prisma;
}

export { prisma };
