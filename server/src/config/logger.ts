type LogLevel = "debug" | "info" | "warn" | "error";

interface Logger {
  debug: (...args: unknown[]) => void;
  info: (...args: unknown[]) => void;
  warn: (...args: unknown[]) => void;
  error: (...args: unknown[]) => void;
}

const levelPriority: Record<LogLevel, number> = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
};

const currentLevel = process.env.LOG_LEVEL as LogLevel | undefined;

function shouldLog(level: LogLevel) {
  if (!currentLevel) return true;
  return levelPriority[level] >= levelPriority[currentLevel];
}

export const logger: Logger = {
  debug: (...args) => shouldLog("debug") && console.debug("[DEBUG]", ...args),
  info: (...args) => shouldLog("info") && console.info("[INFO]", ...args),
  warn: (...args) => shouldLog("warn") && console.warn("[WARN]", ...args),
  error: (...args) => shouldLog("error") && console.error("[ERROR]", ...args),
};

