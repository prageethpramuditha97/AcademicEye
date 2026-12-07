
import jwt, { JwtPayload } from "jsonwebtoken";

export type UserRole = "MANAGER" | "CLIENT";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is not defined in environment variables");
}

export const generateAccessToken = (
  userId: string,
  role: UserRole
): string => {
  return jwt.sign(
    { role },
    JWT_SECRET,
    {
      subject: userId,
      expiresIn: "1d",
    }
  );
};

export const verifyAccessToken = (token: string): JwtPayload => {
  const decoded = jwt.verify(token, JWT_SECRET);

  if (typeof decoded === "string") {
    throw new Error("Invalid token payload");
  }

  return decoded;
};
