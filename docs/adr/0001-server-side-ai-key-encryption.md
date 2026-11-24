# ADR 0001: Server-side encryption of the AI key

## Status

Accepted

## Context

AI translation needs a user-supplied credential (an AI key). The app already keeps
upstream API keys on the app server, but an AI key is entered by the user in the
browser. Storing it in plaintext in `localStorage` would expose it to any script on
the origin, and shipping an encryption key to the browser would defeat the purpose.

## Decision

The user pastes a plaintext AI key once. The app server encrypts it with a secret
read from `.env` and returns ciphertext; browsers persist only that ciphertext.
Every AI request carries the ciphertext, and the app server decrypts it in memory
for the provider call. No plaintext is persisted anywhere. If the encryption
secret is absent, AI providers return a setup error and there is no plaintext
fallback. The single unencrypted loopback hop when the key is first entered is
accepted.

## Consequences

- Browsers never hold an encryption key or plaintext AI key.
- The app server gains a small crypto module and an encryption endpoint.
- AI is disabled with a clear setup message when the secret is missing.
- Cache keys must exclude the AI key.
- A lost `.env` secret invalidates stored ciphertexts.
