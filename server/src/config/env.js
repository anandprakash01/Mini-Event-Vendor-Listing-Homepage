import "dotenv/config";
import {z} from "zod";

const requiredMsg = field => ({
  error: issue => (!issue.input ? `${field} is required!` : `Invalid ${field} format`),
});

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().min(1024).max(65535).default(5000),
  MONGO_URI: z
    .string(requiredMsg("MONGO_URI"))
    .regex(/^mongodb(\+srv)?:\/\//, "Invalid MongoDB connection string"),
  JWT_SECRET_KEY: z
    .string(requiredMsg("JWT_SECRET_KEY"))
    .min(32, "JWT_SECRET_KEY must be at least 32 character long for security"),
  JWT_EXPIRE: z
    .string()
    .regex(
      /^\d+[smhdy]$/,
      "JWT_EXPIRE must be a valid time format (a number followed by s, m, h, d or y e.g., '7d', '24h', '15m')",
    )
    .default("7d"),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
  console.log(`[FATAL] [ENV] Invalid or missing environment variable, shutting down...`);
  _env.error.issues.forEach(issue => {
    console.log(`${issue.path[0]} : ${issue.message}`);
  });
  process.exit(1);
}

const env = Object.freeze(_env.data);

export {env};
