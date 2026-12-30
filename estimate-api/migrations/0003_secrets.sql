-- One-time secret links (iglin.dev/secret/). `data` is encrypted in the sender's browser; the key
-- stays in the link and never reaches the server. A row is deleted when read or when it expires.
CREATE TABLE IF NOT EXISTS secrets (
  id TEXT PRIMARY KEY,
  data TEXT NOT NULL,             -- base64url of IV + AES-GCM ciphertext
  expires INTEGER NOT NULL        -- unix time
);
CREATE INDEX IF NOT EXISTS secrets_expires ON secrets (expires);
