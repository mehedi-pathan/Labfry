import type { Request, Response, NextFunction } from "express"

interface AuthRequest extends Request {
  user?: {
    userId: string
    role: string
  }
}

export const adminOnly = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admin privileges required." })
  }
  next()
}
