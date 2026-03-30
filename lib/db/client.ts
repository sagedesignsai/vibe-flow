import { neon } from '@neondatabase/serverless'
import { NeonHttpDatabase, drizzle } from 'drizzle-orm/neon-http'
import * as schema from './schema'

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not defined')
}

const sql = neon(process.env.DATABASE_URL)
export const db: NeonHttpDatabase<typeof schema> = drizzle(sql, { schema })

export async function getDb() {
  return db
}

export { sql }
