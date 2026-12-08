module.exports = process.env.DATABASE_URL
  ? {
      connectionString: process.env.DATABASE_URL,
      ssl:
        process.env.PG_SSL === "false" ? false : { rejectUnauthorized: false },
    }
  : {
      host: process.env.PG_HOST || "localhost",
      user: process.env.PG_USER, // PostgreSQL username
      database: process.env.PG_DATABASE, // PostgreSQL database name
      password: process.env.PG_PASSWORD, // PostgreSQL password
      port: Number(process.env.PG_PORT || 5432), // PostgreSQL port
      ssl: process.env.PG_SSL === "true" ? { rejectUnauthorized: false } : false,
    };
