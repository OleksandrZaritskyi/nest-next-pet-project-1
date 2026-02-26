import 'dotenv/config';
import path from 'node:path';
import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: path.join('prisma', 'schema.prisma'),
  migrations: {
    path: path.join('prisma', 'migrations'),
  },
  datasource: {
    // process.env fallback to '' allows `prisma generate` (build-time, no DB needed)
    // to succeed; migrate commands at runtime will always have DATABASE_URL set.
    url: process.env.DATABASE_URL ?? '',
  },
});
