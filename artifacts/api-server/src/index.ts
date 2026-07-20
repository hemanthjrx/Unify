import app from "./app";
import { logger } from "./lib/logger";
import { autoSeed } from "./auto-seed";
import { seedExtras, seedOghemzProfile, seedCommunityChats, seedInterests, seedOghemzContent, seedOghemzDMs, seedOghemzNotifications } from "./seed-extras";

const rawPort = process.env["PORT"];

if (!rawPort) {
  throw new Error(
    "PORT environment variable is required but was not provided.",
  );
}

const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

autoSeed()
  .then(() => seedExtras())
  .then(() => seedOghemzProfile())
  .then(() => seedCommunityChats())
  .then(() => seedInterests())
  .then(() => seedOghemzContent())
  .then(() => seedOghemzDMs())
  .then(() => seedOghemzNotifications())
  .catch((err) => logger.error({ err }, "Auto-seed/extras error"));

app.listen(port, (err) => {
  if (err) {
    logger.error({ err }, "Error listening on port");
    process.exit(1);
  }

  logger.info({ port }, "Server listening");
});
