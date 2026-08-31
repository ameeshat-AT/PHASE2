import { defineConfig } from "prisma/config";
import { config } from "dotenv";

// 1. Force immediately evaluation of the .env file
config(); 

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // 2. Add an assertion (!) or fallback option so TypeScript validates it safely
    url: process.env.DATABASE_URL!, 
  },
});