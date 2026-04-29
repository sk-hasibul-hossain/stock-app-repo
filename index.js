import dotenv from "dotenv";

const nodeEnv = process.env.NODE_ENV || "development";
dotenv.config({ path: `.env.${nodeEnv}` });

const { default: app } = await import("./src/app.js");
const { testDatabaseConnection } = await import("./src/config/db.js");

const PORT = process.env.PORT || 5000;

try {
  await testDatabaseConnection();
  console.log("MySQL database connected");
} catch (error) {
  console.error("MySQL database connection failed:", error.message);
  process.exit(1);
}

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
