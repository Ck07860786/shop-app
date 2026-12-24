import bcrypt from "bcrypt";
import type { RegisterInput, LoginInput } from "../validators/auth.validator";
import { prisma } from "../config/db";
import jwt from "jsonwebtoken";
import { BUSINESS_PUBLIC_SELECT } from "./business.service";

export const registerUser = async (data: RegisterInput) => {
  const alreadyExist = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
  });

  if (alreadyExist) {
    throw new Error("Email is already registered");
  }

  const hashPassword = await bcrypt.hash(data.password, 12);

  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashPassword,
    },

    select: {
      id: true,
      password: true,
      role: true,
      createdAt: true,
    },
  });

  return user;
};

export const loginUser = async (data: LoginInput) => {
  const user = await prisma.user.findUnique({
    where: {
      email: data.email,
    },
    include: {
      business: {
        select: BUSINESS_PUBLIC_SELECT,
      },
    },
  });

  if (!user) {
    throw new Error("Invalid Credentials");
  }

  const isValidPassword = await bcrypt.compare(data.password, user.password);

  if (!isValidPassword) {
    throw new Error("Invalid Credentials");
  }

  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    throw new Error("JWT_SECRET is not configured");
  }

  //generate token

  const token = jwt.sign(
    {
      userId: user.id,
      role: user.role,
    },
    jwtSecret,
    {
      expiresIn: "1d",
    },
  );

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      business: user.business,
    },
    token,
  };
};
