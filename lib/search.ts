import type { Prisma } from "@/lib/generated/prisma/client";

/** Normalizes the `q` search param. */
export function searchQuery(value: unknown): string {
  return typeof value === "string" ? value.trim().slice(0, 120) : "";
}

/**
 * Matches users whose full name contains every word of the query, in any order,
 * so "Петров Иван" finds "Иван Петров". A single word also matches e-mail.
 */
export function userNameWhere(q: string): Prisma.UserWhereInput {
  const words = q.split(/\s+/).filter(Boolean).slice(0, 5);
  if (words.length === 0) return {};
  const byName: Prisma.UserWhereInput = { AND: words.map((w) => ({ name: { contains: w } })) };
  return words.length === 1 ? { OR: [byName, { email: { contains: words[0] } }] } : byName;
}
