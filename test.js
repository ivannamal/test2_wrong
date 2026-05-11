const assert = require("assert");
const { getDatabaseConfig, getAppStatus } = require("./index");

assert.deepStrictEqual(
  getAppStatus(),
  {
    service: "demo-api",
    status: "ready"
  },
  "App status should be ready"
);

const config = getDatabaseConfig();

assert.ok(config.url.startsWith("postgres://"), "DATABASE_URL should be a PostgreSQL URL");

console.log("All tests passed");
