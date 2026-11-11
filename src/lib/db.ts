import { neon } from '@neondatabase/serverless';

/**
 * Client Neon Serverless pour PostgreSQL.
 * Utilise la variable DATABASE_URL si disponible.
 */
export function getDbClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    return null;
  }
  return neon(connectionString);
}

let tableInitPromise: Promise<void> | null = null;

/**
 * Initialise la table de stockage de clé/valeur pour les données Konaté Service si elle n'existe pas.
 */
export async function initPostgresStore() {
  const sql = getDbClient();
  if (!sql) return false;

  if (!tableInitPromise) {
    tableInitPromise = (async () => {
      try {
        await sql`
          CREATE TABLE IF NOT EXISTS konate_key_value (
            key VARCHAR(255) PRIMARY KEY,
            value JSONB NOT NULL,
            updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
          );
        `;
      } catch (err) {
        console.error('[db] Erreur initialisation table konate_key_value:', err);
        tableInitPromise = null;
        throw err;
      }
    })();
  }
  await tableInitPromise;
  return true;
}

/**
 * Lit une valeur stockée dans Postgres.
 */
export async function getDbValue<T = unknown>(key: string): Promise<T | null> {
  const sql = getDbClient();
  if (!sql) return null;
  try {
    await initPostgresStore();
    const rows = await sql`
      SELECT value FROM konate_key_value WHERE key = ${key} LIMIT 1;
    `;
    if (rows && rows.length > 0) {
      return rows[0].value as T;
    }
    return null;
  } catch (err) {
    console.error(`[db] Erreur lecture cle "${key}":`, err);
    return null;
  }
}

/**
 * Enregistre une valeur dans Postgres (UPSERT).
 */
export async function setDbValue(key: string, value: unknown): Promise<boolean> {
  const sql = getDbClient();
  if (!sql) return false;
  try {
    await initPostgresStore();
    await sql`
      INSERT INTO konate_key_value (key, value, updated_at)
      VALUES (${key}, ${JSON.stringify(value)}::jsonb, CURRENT_TIMESTAMP)
      ON CONFLICT (key)
      DO UPDATE SET value = EXCLUDED.value, updated_at = CURRENT_TIMESTAMP;
    `;
    return true;
  } catch (err) {
    console.error(`[db] Erreur ecriture cle "${key}":`, err);
    return false;
  }
}

