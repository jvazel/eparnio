import zlib from 'node:zlib';
import type { NextFunction, Request, Response } from 'express';

const MIN_COMPRESS_BYTES = 1024;
const COMPRESSIBLE_CONTENT_TYPE = /^(application\/json|text\/(?!event-stream)|application\/javascript)/i;

/**
 * Middleware de compression HTTP Gzip léger (natif Node `zlib`) optimisant
 * les payloads JSON/CSV sur réseau mobile 4G tout en excluant explicitement
 * les flux temps réel SSE (`text/event-stream`) et l'en-tête `x-no-compression`.
 */
export function compressionMiddleware(req: Request, res: Response, next: NextFunction): void {
  const acceptEncoding = req.header('accept-encoding') ?? '';
  if (!/\bgzip\b/i.test(acceptEncoding) || req.header('x-no-compression')) {
    next();
    return;
  }

  const originalJson = res.json.bind(res);
  const originalSend = res.send.bind(res);

  function shouldCompress(payloadByteLength: number): boolean {
    if (res.headersSent || payloadByteLength < MIN_COMPRESS_BYTES) {
      return false;
    }
    if (res.getHeader('Content-Encoding')) {
      return false;
    }
    const contentType = String(res.getHeader('Content-Type') ?? '');
    if (contentType.toLowerCase().includes('text/event-stream')) {
      return false;
    }
    return COMPRESSIBLE_CONTENT_TYPE.test(contentType);
  }

  function sendCompressed(buffer: Buffer, fallback: () => Response): Response {
    zlib.gzip(buffer, (err, compressed) => {
      if (err || res.headersSent) {
        if (!res.headersSent) {
          fallback();
        }
        return;
      }
      res.setHeader('Content-Encoding', 'gzip');
      res.setHeader('Vary', 'Accept-Encoding');
      res.setHeader('Content-Length', String(compressed.byteLength));
      res.end(compressed);
    });
    return res;
  }

  res.json = ((body: unknown): Response => {
    if (!res.getHeader('Content-Type')) {
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
    }
    const serialized = JSON.stringify(body);
    if (serialized === undefined) {
      return originalJson(body);
    }
    const buffer = Buffer.from(serialized, 'utf8');
    if (shouldCompress(buffer.byteLength)) {
      return sendCompressed(buffer, () => originalJson(body));
    }
    return originalJson(body);
  }) as Response['json'];

  res.send = ((body?: unknown): Response => {
    if (typeof body === 'string' || Buffer.isBuffer(body)) {
      const buffer = typeof body === 'string' ? Buffer.from(body, 'utf8') : body;
      if (shouldCompress(buffer.byteLength)) {
        return sendCompressed(buffer, () => originalSend(body));
      }
    }
    return originalSend(body);
  }) as Response['send'];

  next();
}
