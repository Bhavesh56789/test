import path from 'path';
import dotenv from 'dotenv';

const envFiles = [
  path.resolve(process.cwd(), '.env'),
  path.resolve(__dirname, '../../.env')
];

for (const envFile of Array.from(new Set(envFiles))) {
  dotenv.config({ path: envFile, override: false, quiet: true });
}

function clean(value: string | undefined) {
  return value?.trim().replace(/^['\"]|['\"]$/g, '');
}

function buildDatabaseUrl() {
  const explicitDatabaseUrl = clean(process.env.DATABASE_URL);
  if (explicitDatabaseUrl) return explicitDatabaseUrl;

  const host = clean(process.env.DB_HOST) || 'localhost';
  const port = Number(clean(process.env.DB_PORT) || 5432);
  const database = clean(process.env.DB_NAME) || 'product_management';
  const username = clean(process.env.DB_USER) || 'postgres';
  const password = clean(process.env.DB_PASSWORD) || 'postgres';

  return `postgresql://${encodeURIComponent(username)}:${encodeURIComponent(password)}@${host}:${port}/${database}`;
}

export const env = {
  nodeEnv: clean(process.env.NODE_ENV) || 'development',
  port: Number(clean(process.env.PORT) || 4000),
  corsOrigin: clean(process.env.CORS_ORIGIN) || 'http://localhost:4200',
  databaseUrl: buildDatabaseUrl(),
  uploadDir: path.resolve(clean(process.env.UPLOAD_DIR) || 'storage/uploads'),
  reportDir: path.resolve(clean(process.env.REPORT_DIR) || 'storage/reports'),
  jobPollIntervalMs: Number(clean(process.env.JOB_POLL_INTERVAL_MS) || 3000)
};
