/**
 * Banco Postgres LOCAL para desenvolvimento, sem Docker e sem instalar nada no Windows: o pacote
 * embedded-postgres traz os binários do Postgres 17 (mesma versão do Neon) dentro do node_modules.
 *
 * Uso: `npm run db` num terminal (deixe aberto) e `npm run dev` em outro. Ctrl+C desliga o banco.
 * Dados ficam em `.data/postgres` (fora do Git). Escuta só em localhost; a senha é fixa e só vale aqui.
 * Produção e prévias usam o Neon (DATABASE_URL na Vercel), nunca este banco.
 */
import EmbeddedPostgres from "embedded-postgres";
import { existsSync } from "node:fs";
import { join } from "node:path";

export const LOCAL_DB = { port: 54329, user: "armadura", password: "armadura-local", database: "armadura" };

const dataDir = join(process.cwd(), ".data", "postgres");
const pg = new EmbeddedPostgres({
  databaseDir: dataDir,
  port: LOCAL_DB.port,
  user: LOCAL_DB.user,
  password: LOCAL_DB.password,
  authMethod: "scram-sha-256",
  persistent: true,
  initdbFlags: ["--encoding=UTF8", "--locale=C"],
  postgresFlags: ["-c", "listen_addresses=localhost"],
  onLog: () => {},
});

if (!existsSync(join(dataDir, "PG_VERSION"))) {
  console.log("Criando o banco local em .data/postgres…");
  await pg.initialise();
}
await pg.start();

const client = pg.getPgClient();
await client.connect();
const exists = await client.query("select 1 from pg_database where datname = $1", [LOCAL_DB.database]);
await client.end();
if (exists.rowCount === 0) await pg.createDatabase(LOCAL_DB.database);

const url = `postgres://${LOCAL_DB.user}:${LOCAL_DB.password}@localhost:${LOCAL_DB.port}/${LOCAL_DB.database}`;
console.log(`Postgres local no ar: ${url}`);
if (process.argv.includes("--once")) {
  // Modo CI/teste: só garante que o banco existe e desliga.
  await pg.stop();
} else {
  console.log("Deixe este terminal aberto. Ctrl+C desliga o banco.");
  const shutdown = async () => {
    await pg.stop();
    process.exit(0);
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}
