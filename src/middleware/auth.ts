import type { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"
import User from "../models/User"

interface AuthRequest extends Request {
  user?: {
    userId: string
    role: string
  }
}

export const auth = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const token = req.cookies.token || req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      return res.status(401).json({ message: "Access denied. No token provided." });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string, exp: number };

    // Check token expiration
    if (decoded.exp * 1000 < Date.now()) {
      return res.status(401).json({ message: "Token expired. Please log in again." });
    }

    const user = await User.findById(decoded.userId);

    if (!user) {
      return res.status(401).json({ message: "Invalid token. User not found." });
    }

    if (!user.isEmailVerified) {
      return res.status(401).json({ message: "Email not verified. Please verify your email." });
    }

    req.user = {
      userId: user._id.toString(),
      role: user.role,
    };

    next();
  } catch (error) {
    console.error("Auth middleware error:", error);
    res.status(401).json({ message: "Invalid token." });
  }
};
