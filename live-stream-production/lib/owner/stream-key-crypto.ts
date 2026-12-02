import "server-only";
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

const ENCRYPTED_STREAM_KEY_PREFIX = "enc:v1:";

function resolveEncryptionKey(): Buffer {
  const configured = process.env.TOKEN_ENCRYPTION_KEY?.trim();
  if (!configured) {
    throw new Error("TOKEN_ENCRYPTION_KEY must be configured to read or save encrypted stream keys.");
  }

  const key = Buffer.from(configured, "base64");
  if (key.byteLength !== 32) {
    throw new Error("TOKEN_ENCRYPTION_KEY must be a base64-encoded 32-byte key.");
  }
  return key;
}

export function isEncryptedStreamKey(value: unknown): value is string {
  return typeof value === "string" && value.startsWith(ENCRYPTED_STREAM_KEY_PREFIX);
}

export function encryptStreamKeyAtRest(streamKey: string): string {
  if (!streamKey) return "";

  const configured = process.env.TOKEN_ENCRYPTION_KEY?.trim();
  if (!configured && process.env.NODE_ENV !== "production") {
    // Local development may use plaintext test keys; production never may.
    return streamKey;
  }

  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", resolveEncryptionKey(), iv);
  const encrypted = Buffer.concat([cipher.update(streamKey, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${ENCRYPTED_STREAM_KEY_PREFIX}${iv.toString("base64url")}:${tag.toString("base64url")}:${encrypted.toString("base64url")}`;
}

export function decryptStreamKeyAtRest(value: string): string {
  if (!isEncryptedStreamKey(value)) return value;

  const [, ivValue, tagValue, encryptedValue] = value.match(/^enc:v1:([^:]+):([^:]+):([^:]+)$/) ?? [];
  if (!ivValue || !tagValue || !encryptedValue) {
    throw new Error("Stored stream key has an unsupported encrypted format.");
  }

  const decipher = createDecipheriv(
    "aes-256-gcm",
    resolveEncryptionKey(),
    Buffer.from(ivValue, "base64url"),
  );
  decipher.setAuthTag(Buffer.from(tagValue, "base64url"));
  return Buffer.concat([
    decipher.update(Buffer.from(encryptedValue, "base64url")),
    decipher.final(),
  ]).toString("utf8");
}
