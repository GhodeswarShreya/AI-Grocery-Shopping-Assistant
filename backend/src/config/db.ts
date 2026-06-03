import { Pool } from "pg";

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "shoppers_mart",
  password: "#Shreya@20",
  port: 5432,
});

export default pool;