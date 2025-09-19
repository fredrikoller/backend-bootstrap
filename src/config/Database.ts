import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

export class Database {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      user: process.env.DB_USER,
      host: process.env.DB_HOST,
      database: process.env.DB_NAME,
      password: process.env.DB_PASSWORD,
      port: Number(process.env.DB_PORT),
    });
  }

  public async connect(): Promise<void> {
    try {
      await this.pool.connect();
      console.log("Connected to the database");
    } catch (error) {
      console.error("Database connection error:", error);
      throw error;
    }
  }

  public getPool(): Pool {
    return this.pool;
  }
}
