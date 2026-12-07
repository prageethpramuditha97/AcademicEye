
export interface StaffLoginInput {
  identifier: string;
  password: string;
}

export const validateStaffLogin = (
  data: unknown
): StaffLoginInput => {
  if (!data || typeof data !== "object") {
    throw new Error("Invalid request data");
  }

  const input = data as Record<string, unknown>;

  const identifier =
    typeof input.identifier === "string"
      ? input.identifier.trim()
      : "";

  const password =
    typeof input.password === "string"
      ? input.password
      : "";

  if (!identifier || !password) {
    throw new Error("Username/email and password are required");
  }

  if (identifier.length > 255 || password.length > 72) {
    throw new Error("Invalid login input");
  }

  return { identifier, password };
};
