import { randomBytes } from "crypto";

export interface RandomEmailOptions {
  /** Prefix placed before the unique identifier (default: "testuser"). */
  prefix?: string;
  /** Email domain without a leading "@" (default: "example.com"). */
  domain?: string;
}

/**
 * Generates a unique, valid random email address suitable for parallel test runs.
 *
 * @example
 * generateRandomEmail();
 * // => "testuser-m9x2k1a4-3f8c2d1e@example.com"
 *
 * @example
 * generateRandomEmail({ prefix: "signup", domain: "email.com" });
 * // => "signup-m9x2k1a4-7b1e4a90@email.com"
 */
export function generateRandomEmail(options: RandomEmailOptions = {}): string {
  const { prefix = "testuser", domain = "example.com" } = options;

  const sanitizedPrefix = prefix
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, "")
    .replace(/\.{2,}/g, ".")
    .replace(/^[._-]+|[._-]+$/g, "") || "testuser";

  const sanitizedDomain = domain.trim().toLowerCase().replace(/^@+/, "") || "example.com";
  const timestamp = Date.now().toString(36);
  const randomSuffix = randomBytes(4).toString("hex");

  return `${sanitizedPrefix}-${timestamp}-${randomSuffix}@${sanitizedDomain}`;
}
