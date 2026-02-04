import jwt from "jsonwebtoken";
import {
  ACCESS_TOKEN_EXPIRE,
  REFRESH_TOKEN_EXPIRE
} from "../config/jwt.js";

export const generateAccessToken = (userId) => {
  return jwt.sign(
    { userId },
    "accessToken123",
    { expiresIn: ACCESS_TOKEN_EXPIRE }
  );
};

export const generateRefreshToken = (userId) => {
  return jwt.sign(
    { userId },
    "refreshToken123",
    { expiresIn: REFRESH_TOKEN_EXPIRE }
  );
};
