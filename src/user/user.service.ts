import { Database } from "../config/Database";

export class UserService {
  private db: Database;

  constructor() {
    this.db = new Database();
  }

  public async getAllUsers(): Promise<any[]> {
    const pool = this.db.getPool();
    const result = await pool.query("SELECT * FROM users");
    return result.rows;
  }
}
