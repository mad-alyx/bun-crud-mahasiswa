import mysql from "mysql2/promise";

export const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "root", // Sesuai catatanmu: pw root
  database: "kampus" // Sesuai catatanmu: nama database kampus
});