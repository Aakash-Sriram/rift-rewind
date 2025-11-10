'use server'

import { auth } from '@clerk/nextjs/server'
import { RiotProfiles } from '../db/schema'
import { db } from '../db'

export async function addFriend(formData: FormData) {
  const { isAuthenticated, userId } = await auth();
  if (!isAuthenticated) throw new Error("User not found");

  const gameName = formData.get("gameName") as string;
  const tagline = formData.get("tagline") as string;

  if (!gameName || !tagline) throw new Error("Missing friend info");

  const friend = `${gameName}#${tagline}`;

  // Get current friends
  const existing = await db.query.RiotProfiles.findFirst({
    where: (t, { eq }) => eq(t.userId, userId)
  });

  const current = existing?.friends ?? [];

  // avoid duplicates
  if (current.includes(friend)) return;

  const updated = [...current, friend];

  await db.insert(RiotProfiles)
    .values({
      userId,
      friends: updated
    })
    .onConflictDoUpdate({
      target: RiotProfiles.userId,
      set: { friends: updated }
    });
}
