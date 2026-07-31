import os from "os";
import app from "./app";
import sequelize from "./config/dataBase";
// import { startCronJobs } from "./jobs/index";

const PORT = process.env.PORT || 8080;

/**
 * Utility: Get local LAN IP address
 */
const getLocalIP = (): string => {
  const interfaces = os.networkInterfaces();
  for (const name in interfaces) {
    for (const iface of interfaces[name] || []) {
      if (iface.family === "IPv4" && !iface.internal) {
        return iface.address;
      }
    }
  }
  return "localhost";
};

/**
 * Start server and connect database
 */
const startServer = async (): Promise<void> => {
  try {
    // Connect to database
    await sequelize.authenticate();
    console.log("✅ Connected to SQL Server via Sequelize");

    // ⚠️ In production, use migrations instead of sync()
    // await sequelize.sync();

    // Start Express server
    app.listen(PORT as any, "0.0.0.0", () => {
      console.log("🚀 Server is running");
      console.log(`→ Local:   http://localhost:${PORT}`);
      console.log(`→ Network: http://${getLocalIP()}:${PORT}`);
      // startCronJobs()
    });
  } catch (err) {
    console.error("❌ Failed to start server:", err);
    process.exit(1);
  }
};

startServer();
