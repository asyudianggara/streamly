// Setup MySQL Database untuk STREAMLY
// Run: node setup-db.js

const mysql = require("mysql2/promise");
const fs = require("fs");
const path = require("path");

async function setupDatabase() {
  let connection;

  try {
    // Connect ke MySQL (tanpa database dulu)
    console.log("🔄 Connecting to MySQL...");
    connection = await mysql.createConnection({
      host: "localhost",
      user: "root",
      password: "",
      multipleStatements: true,
    });

    console.log("✅ Connected to MySQL");

    // Read SQL script
    const sqlFile = fs.readFileSync(
      path.join(__dirname, "setup-mysql.sql"),
      "utf8",
    );

    console.log("🔄 Creating database and tables...");

    // Execute SQL commands
    const queries = sqlFile.split(";").filter((q) => q.trim());

    for (const query of queries) {
      if (query.trim()) {
        try {
          await connection.query(query);
        } catch (err) {
          // Ignore "database already exists" errors
          if (!err.message.includes("already exists")) {
            console.log(`⚠️  ${err.message}`);
          }
        }
      }
    }

    console.log("✅ Database setup completed!");
    console.log("📊 Database: streamly");
    console.log(
      "📋 Tables created: users, movies, watch_histories, watchlists",
    );
    console.log("🎬 Sample movies inserted: 10");
    console.log("👤 Test user: test@streamly.com / Test123456!");
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

setupDatabase();
