
import prisma from "../config/prisma";
import { comparePassword } from "../utils/password";
import { generateAccessToken } from "../utils/jwt";
import crypto from "node:crypto";
import { sendPasswordResetEmail } from "./email.service";
import { hashPassword } from "../utils/password";

interface StaffLoginInput {
  identifier: string;
  password: string;
}


export const resetPassword = async (
  token: string,
  newPassword: string
) => {
  const tokenHash = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");

  const resetRecord = await prisma.passwordResetToken.findUnique({
    where: { tokenHash },
  });

  if (
    !resetRecord ||
    resetRecord.usedAt ||
    resetRecord.expiresAt <= new Date()
  ) {
    throw new Error("Invalid or expired reset token");
  }

  const passwordHash = await hashPassword(newPassword);

  await prisma.$transaction(async (tx) => {
    const result = await tx.passwordResetToken.updateMany({
      where: {
        id: resetRecord.id,
        usedAt: null,
        expiresAt: { gt: new Date() },
      },
      data: {
        usedAt: new Date(),
      },
    });

    if (result.count !== 1) {
      throw new Error("Invalid or expired reset token");
    }

    await tx.staffUser.update({
      where: { id: resetRecord.staffUserId },
      data: { passwordHash },
    });

    // Invalidate other outstanding reset tokens.
    await tx.passwordResetToken.updateMany({
      where: {
        staffUserId: resetRecord.staffUserId,
        usedAt: null,
      },
      data: { usedAt: new Date() },
    });
  });

  return { message: "Password reset successful" };
};


export const forgotPassword = async (email: string) => {
  const user = await prisma.staffUser.findUnique({
    where: { email },
  });

  // Always return a generic response to avoid revealing accounts.
  if (!user || !user.isActive) {
    return {
      message: "If the account exists, a reset link will be sent.",
    };
  }

  // Generate a secure random token.
  const resetToken = crypto.randomBytes(32).toString("hex");

  // Store only the hashed token.
  const tokenHash = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

  await prisma.$transaction(async (tx) => {
    // Invalidate previous unused reset tokens.
    await tx.passwordResetToken.updateMany({
      where: {
        staffUserId: user.id,
        usedAt: null,
      },
      data: {
        usedAt: new Date(),
      },
    });

    await tx.passwordResetToken.create({
      data: {
        tokenHash,
        staffUserId: user.id,
        expiresAt,
      },
    });
  });

  const resetLink =
    `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;

  await sendPasswordResetEmail({
    to: user.email,
    resetLink,
  });

  return {
    message: "If the account exists, a reset link will be sent.",
  };
};


export const staffLogin = async (data: StaffLoginInput) => {
  // Find account using username or email
  const user = await prisma.staffUser.findFirst({
    where: {
      OR: [
        { username: data.identifier },
        { email: data.identifier },
      ],
    },
  });

  // Only active Manager accounts can log in
  if (!user || !user.isActive || user.role !== "MANAGER") {
    throw new Error("Invalid username/email or password");
  }

  // Verify password
  const isPasswordValid = await comparePassword(
    data.password,
    user.passwordHash
  );

  if (!isPasswordValid) {
    throw new Error("Invalid username/email or password");
  }

  // Generate Manager JWT
  const token = generateAccessToken(user.id, "MANAGER");

  return {
    token,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      role: "MANAGER" as const,
    },
  };
};


export const clientLogin = async (accessCode: string) => {
  // Hash the access code before searching the database
  const tokenHash = crypto
    .createHash("sha256")
    .update(accessCode.trim())
    .digest("hex");

  // Find the access code
  const accessCodeRecord = await prisma.clientAccessCode.findUnique({
    where: { tokenHash },
    include: {
      client: true,
    },
  });

  // Validate access code
  if (
    !accessCodeRecord ||
    accessCodeRecord.usedAt ||
    accessCodeRecord.expiresAt <= new Date()
  ) {
    throw new Error("Invalid or expired access code");
  }

  // Generate Client JWT
  const token = generateAccessToken(
    accessCodeRecord.clientId,
    "CLIENT"
  );

  // Mark access code as used
  const result = await prisma.clientAccessCode.updateMany({
    where: {
      id: accessCodeRecord.id,
      usedAt: null,
      expiresAt: { gt: new Date() },
    },
    data: {
      usedAt: new Date(),
    },
  });

  if (result.count !== 1) {
    throw new Error("Invalid or expired access code");
  }

  return {
    token,
    user: {
      id: accessCodeRecord.client.id,
      name: accessCodeRecord.client.name,
      email: accessCodeRecord.client.email,
      role: "CLIENT" as const,
    },
  };
};
