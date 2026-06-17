// Simple abstraction to send errors to an external service (e.g., Sentry)

export const logger = {
  error: (error: unknown, context?: Record<string, unknown>) => {
    // In production, this would be: 
    // Sentry.captureException(error, { extra: context });
    console.error("[Logger Error]", error, context || "");
  },
  info: (message: string, context?: Record<string, unknown>) => {
    // Sentry.captureMessage(message, "info");
    console.info("[Logger Info]", message, context || "");
  }
};
