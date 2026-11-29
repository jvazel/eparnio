import { env } from '../config/env';

export type LogLevel = 'info' | 'warn' | 'error';

const SENSITIVE_KEY_PATTERN = /^(authorization|cookie|password|newpassword|currentpassword|token|refreshtoken|jwt|secret)$/i;

/**
 * Masque récursivement les champs sensibles (mots de passe, tokens, en-têtes d'auth)
 * avant toute sérialisation dans les logs structurés.
 */
export function redactSensitiveData(value: unknown, depth = 0): unknown {
  if (depth > 5 || value === null || value === undefined) {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map((item) => redactSensitiveData(item, depth + 1));
  }

  if (typeof value === 'object') {
    const output: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
      if (SENSITIVE_KEY_PATTERN.test(key)) {
        output[key] = '[REDACTED]';
      } else {
        output[key] = redactSensitiveData(val, depth + 1);
      }
    }
    return output;
  }

  return value;
}

function writeLog(level: LogLevel, message: string, context?: Record<string, unknown>): void {
  if (env.NODE_ENV === 'test') {
    return;
  }

  const sanitizedContext = context
    ? (redactSensitiveData(context) as Record<string, unknown>)
    : undefined;

  if (env.NODE_ENV === 'production') {
    const entry = {
      timestamp: new Date().toISOString(),
      level,
      message,
      ...(sanitizedContext ?? {})
    };
    const line = JSON.stringify(entry);
    if (level === 'error') {
      console.error(line);
    } else if (level === 'warn') {
      console.warn(line);
    } else {
      console.log(line);
    }
    return;
  }

  const prefix = `[${level.toUpperCase()}] ${message}`;
  if (level === 'error') {
    console.error(prefix, sanitizedContext ?? '');
  } else if (level === 'warn') {
    console.warn(prefix, sanitizedContext ?? '');
  } else {
    console.log(prefix, sanitizedContext ?? '');
  }
}

export const logger = {
  info(message: string, context?: Record<string, unknown>): void {
    writeLog('info', message, context);
  },
  warn(message: string, context?: Record<string, unknown>): void {
    writeLog('warn', message, context);
  },
  error(message: string, context?: Record<string, unknown>): void {
    writeLog('error', message, context);
  }
};
