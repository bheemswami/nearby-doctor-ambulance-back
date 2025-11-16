import Database, { Database as DBInstance, RunResult, Statement } from "better-sqlite3";
import fs from "fs";
import path from "path";

import ENV from "@src/common/constants/ENV";
import { NodeEnvs } from "@src/common/constants";

// -------------------------------------------
// DB FILE PATH
// -------------------------------------------
const DB_FILE_NAME =
  ENV.NodeEnv === NodeEnvs.Production
    ? "database.prod.sqlite"
    : "database.dev.sqlite";

const DB_PATH = path.resolve(process.cwd(), DB_FILE_NAME);

// -------------------------------------------
// ALLOWED TABLES (to prevent SQL injection)
// -------------------------------------------
const VALID_TABLES = ["doctors", "ambulances"] as const;

export type ValidTable = (typeof VALID_TABLES)[number];

// -------------------------------------------
// SQLite Class
// -------------------------------------------
class SQLiteDB {
  private db: DBInstance;
  private cache = new Map<string, Statement>();

  constructor() {
    this.db = new Database(DB_PATH);
    this.initializeSchema();
  }

  // -------------------------------------------
  // Schema & Indexes
  // -------------------------------------------
  private initializeSchema() {
    // doctors table
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS doctors (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        image TEXT,
        location TEXT,
        latitude REAL NOT NULL,
        longitude REAL NOT NULL,
        specialization TEXT,
        experience INTEGER,
        created_at TEXT DEFAULT (datetime('now')),
        updated_at TEXT DEFAULT (datetime('now'))
      );
    `);

    // ambulances table
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS ambulances (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        image TEXT,
        location TEXT,
        latitude REAL NOT NULL,
        longitude REAL NOT NULL,
        vehicle_number TEXT,
        driver_name TEXT,
        created_at TEXT DEFAULT (datetime('now')),
        updated_at TEXT DEFAULT (datetime('now'))
      );
    `);

    // Add fast latitude/longitude indexes
    this.db.exec(`CREATE INDEX IF NOT EXISTS idx_doctors_latlng ON doctors(latitude, longitude);`);
    this.db.exec(`CREATE INDEX IF NOT EXISTS idx_ambulances_latlng ON ambulances(latitude, longitude);`);
  }

  // -------------------------------------------
  // Prepared statements + cache
  // -------------------------------------------
  private prepare(sql: string): Statement {
    if (!this.cache.has(sql)) {
      this.cache.set(sql, this.db.prepare(sql));
    }
    return this.cache.get(sql)!;
  }

  // -------------------------------------------
  // run / get / all WITH error handling
  // -------------------------------------------
  run(sql: string, params?: any[]): RunResult {
    try {
      return this.prepare(sql).run(params ?? []);
    } catch (err) {
      console.error("SQL run error:", sql, params, err);
      throw err;
    }
  }

  get<T = unknown>(sql: string, params?: any[]): T | undefined {
    try {
      return this.prepare(sql).get(params ?? []) as T;
    } catch (err) {
      console.error("SQL get error:", sql, params, err);
      throw err;
    }
  }

  all<T = unknown>(sql: string, params?: any[]): T[] {
    try {
      return this.prepare(sql).all(params ?? []) as T[];
    } catch (err) {
      console.error("SQL all error:", sql, params, err);
      throw err;
    }
  }

  // -------------------------------------------
  // Insert
  // -------------------------------------------
  insert<T extends Record<string, any>>(table: ValidTable, data: T): number {
    const keys = Object.keys(data);
    const placeholders = keys.map(() => "?").join(", ");

    const sql = `INSERT INTO ${table} (${keys.join(",")}) VALUES (${placeholders})`;

    const result = this.run(sql, Object.values(data));
    return Number(result.lastInsertRowid);
  }

  // -------------------------------------------
  // Update
  // -------------------------------------------
  update<T extends Record<string, any>>(table: ValidTable, id: number, data: T): void {
    const keys = Object.keys(data);
    const setCols = keys.map((k) => `${k}=?`).join(", ");

    const sql = `UPDATE ${table} SET ${setCols}, updated_at = datetime('now') WHERE id=?`;

    this.run(sql, [...Object.values(data), id]);
  }

  // -------------------------------------------
  // Remove / Delete
  // -------------------------------------------
  remove(table: ValidTable, id: number): boolean {
    const result = this.run(`DELETE FROM ${table} WHERE id=?`, [id]);
    return result.changes > 0;
  }

  // -------------------------------------------
  // Find By ID
  // -------------------------------------------
  findById<T>(table: ValidTable, id: number): T | undefined {
    return this.get<T>(`SELECT * FROM ${table} WHERE id = ?`, [id]);
  }

  // -------------------------------------------
  // Pagination
  // -------------------------------------------
  async getWithPagination<T>(table: ValidTable, page: number, limit: number) {
    const offset = (page - 1) * limit;

    // fetch rows
    const data = await this.all<T>(
      `SELECT * FROM ${table} ORDER BY id DESC LIMIT ? OFFSET ?`,
      [limit, offset]
    );

    // get total count
    const totalRow = await this.get<{ total: number }>(
      `SELECT COUNT(*) as total FROM ${table}`
    );

    return {
      data,
      total: totalRow?.total ?? 0,
      page,
      limit,
    };
  }

  async count(table: ValidTable) {
    const row = await this.get<{ total: number }>(
      `SELECT COUNT(*) as total FROM ${table}`
    );
    return row?.total ?? 0;
  }

  async getNearbyCount(table: ValidTable, lat: number, lng: number, radius: number) {
    const row = await this.get<{ total: number }>(
      `
      SELECT COUNT(*) as total
      FROM ${table}
      WHERE (
        6371 * acos(
          cos(radians(?)) *
          cos(radians(latitude)) *
          cos(radians(longitude) - radians(?)) +
          sin(radians(?)) *
          sin(radians(latitude))
        )
      ) < ?
      `,
      [lat, lng, lat, radius]
    );

    return row?.total ?? 0;
  }

  // -------------------------------------------
  // Clean Database
  // -------------------------------------------
  cleanDb(): void {
    this.db.exec(`
      DELETE FROM doctors;
      DELETE FROM ambulances;
      VACUUM;
    `);
  }

  // -------------------------------------------
  // Close DB
  // -------------------------------------------
  close(): void {
    this.db.close();
  }



  // SEED DATABASE
  seed(): void {
    console.log("Running database seed...");

    try {
      const doctorsFile = path.join(process.cwd(), "src/seeds", "doctors.json");
      const ambulancesFile = path.join(process.cwd(), "src/seeds", "ambulances.json");

      if (!fs.existsSync(doctorsFile) || !fs.existsSync(ambulancesFile)) {
        console.log("Seed files missing. Skipping...",);
        return;
      }

      const doctorsSeed = JSON.parse(fs.readFileSync(doctorsFile, "utf8"));
      const ambulancesSeed = JSON.parse(fs.readFileSync(ambulancesFile, "utf8"));

      // Insert doctors
      doctorsSeed.forEach((doc: any) => {
        this.insert("doctors", doc);
      });

      // Insert ambulances
      ambulancesSeed.forEach((amb: any) => {
        this.insert("ambulances", amb);
      });

      console.log("Seed completed successfully!");

    } catch (err) {
      console.error("Seed failed:", err);
    }
  }
}

// Export singleton instance
const sqlite = new SQLiteDB();
export default sqlite;
