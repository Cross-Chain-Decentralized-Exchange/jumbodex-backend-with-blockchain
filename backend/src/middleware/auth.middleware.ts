import jwt from "jsonwebtoken";
import {Response, NextFunction} from "express";
import { configDotenv } from "dotenv";
import { AuthenticatedUser } from "../../types/types";

configDotenv();

const authenticate = (req: AuthenticatedUser, res: Response, next: NextFunction): void => {
  const authHeader = req.headers["authorization"];

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ success: false, error: "Missing or invalid token" });
    return;
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    req.user = decoded; // Attach user data to request object
    next();
  } catch (err) {
    console.error("JWT Verification Error:");
    res.status(403).json({ success: false, error: "Unauthorized" });
  }
}

export default authenticate;

