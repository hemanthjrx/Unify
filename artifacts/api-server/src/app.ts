import express, { type Express } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";
import { mkdirSync } from "fs";
import path from "path";
import os from "os";

// Use a workspace-relative directory so uploads survive server restarts.
// Falls back to OS temp on systems where the working directory is not writable.
const UPLOAD_DIR = process.env["UPLOAD_DIR"] || path.join(process.cwd(), "uploads");
try { mkdirSync(UPLOAD_DIR, { recursive: true }); } catch {}

const app: Express = express();

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return { id: req.id, method: req.method, url: req.url?.split("?")[0] };
      },
      res(res) {
        return { statusCode: res.statusCode };
      },
    },
  }),
);

app.use(cors({ credentials: true, origin: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/uploads", express.static(UPLOAD_DIR));

// Serve bundled demo assets (ID card + fee receipt sample images) persistently
app.use("/api/storage/demo-assets", express.static(path.join(process.cwd(), "public")));

app.use("/api", router);

export default app;
export { UPLOAD_DIR };
