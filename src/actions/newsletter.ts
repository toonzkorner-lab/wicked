"use server";
import { prisma } from "@/lib/db";

export async function subscribeNewsletter(email: string) {
  try {
    await prisma.newsletter.create({ data: { email } });
    return { success: true };
  } catch (error: any) {
    if (error.code === "P2002") {
      return { success: false, error: "Already subscribed!" };
    }
    return { success: false, error: "Failed to subscribe" };
  }
}
