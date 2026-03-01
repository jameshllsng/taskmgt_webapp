import bcrypt from "bcryptjs";
import { db } from "../../config/db";
import { AppError } from "../../utils/appError";
import { signToken } from "../../utils/jwt";
import { LoginInput, RegisterInput } from "./auth.schemas";

type AuthResponse = {
  token: string;
  user: {
    id: number;
    name: string;
    email: string;
  };
};

type DatabaseError = {
  code?: string;
};

const normalizeEmail = (value: string): string => value.trim().toLowerCase();
const isUniqueViolation = (error: unknown): error is DatabaseError =>
  typeof error === "object" && error !== null && "code" in error && error.code === "23505";

export const authService = {
  async register(input: RegisterInput): Promise<AuthResponse> {
    const email = normalizeEmail(input.email);
    const name = input.name.trim();
    const passwordHash = await bcrypt.hash(input.password, 10);
    let inserted;

    try {
      inserted = await db.query<{ id: number; name: string; email: string }>(
        `INSERT INTO users (name, email, password_hash)
         VALUES ($1, $2, $3)
         RETURNING id, name, email`,
        [name, email, passwordHash],
      );
    } catch (error) {
      if (isUniqueViolation(error)) {
        throw new AppError("Email already in use", 409);
      }
      throw error;
    }

    const user = inserted.rows[0];
    if (!user) {
      throw new AppError("Unable to create user", 500);
    }

    return {
      token: signToken({ userId: user.id, email: user.email }),
      user,
    };
  },

  async login(input: LoginInput): Promise<AuthResponse> {
    const email = normalizeEmail(input.email);
    const found = await db.query<{
      id: number;
      name: string;
      email: string;
      password_hash: string;
    }>(
      "SELECT id, name, email, password_hash FROM users WHERE email = $1",
      [email],
    );

    const user = found.rows[0];
    if (!user) {
      throw new AppError("Invalid credentials", 401);
    }

    const isValid = await bcrypt.compare(input.password, user.password_hash);
    if (!isValid) {
      throw new AppError("Invalid credentials", 401);
    }

    return {
      token: signToken({ userId: user.id, email: user.email }),
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    };
  },
};
