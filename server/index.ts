import "dotenv/config";
import http from "http";
import app from "./src/app";
import { setupVite, serveStatic, log } from "./vite";
import { env, isDevelopment } from "./src/config/env";

// Set NODE_ENV if not already set (for local development)
if (!process.env.NODE_ENV) {
  process.env.NODE_ENV = "development";
}

(async () => {
  const server = http.createServer(app);

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (isDevelopment) {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  // Serve the app on the port specified in the environment variable PORT
  // Defaults to 5001 if not specified.
  // This serves both the API and the client.
  const port = env.PORT ?? 5001;
  server.listen(port, "0.0.0.0", () => {
    log(`serving on port ${port}`);
  });
})();
