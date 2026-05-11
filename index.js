function getDatabaseConfig() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("DATABASE_URL environment variable is required");
  }

  return {
    url: databaseUrl,
    connected: false
  };
}

function getAppStatus() {
  return {
    service: "demo-api",
    status: "ready"
  };
}

module.exports = {
  getDatabaseConfig,
  getAppStatus
};
