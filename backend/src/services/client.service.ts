
import prisma from "../config/prisma";
import crypto from "node:crypto";

export const generateClientAccessCode = async (clientId: string) => {
  // Check whether the client exists
  const client = await prisma.client.findUnique({
    where: { id: clientId },
  });

  if (!client) {
    throw new Error("Client not found");
  }

  // Generate a secure access code
  const accessCode = crypto.randomBytes(24).toString("hex");

  // Store only the hashed access code
  const tokenHash = crypto
    .createHash("sha256")
    .update(accessCode)
    .digest("hex");

  // Access code expires after 24 hours
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

  await prisma.$transaction(async (tx) => {
    // Invalidate previous unused codes for this client
    await tx.clientAccessCode.updateMany({
      where: {
        clientId,
        usedAt: null,
        expiresAt: { gt: new Date() },
      },
      data: {
        usedAt: new Date(),
      },
    });

    // Save the new access code hash
    await tx.clientAccessCode.create({
      data: {
        tokenHash,
        clientId,
        expiresAt,
      },
    });
  });

  // Return the original code only once
  return {
    accessCode,
    expiresAt,
    client: {
      id: client.id,
      name: client.name,
      email: client.email,
    },
  };
};
