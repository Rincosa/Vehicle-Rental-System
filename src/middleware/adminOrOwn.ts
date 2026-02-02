import { NextFunction, Request, Response } from "express";

export const adminOrOwn = (req: Request, res: Response, next:NextFunction) => {
  const { userId } = req.params;
  const loggedInUser = req.user;

  console.log(loggedInUser?.id)
  console.log(userId)
  console.log(loggedInUser)

  // Admin → always allowed
  if (loggedInUser?.role === "admin") {
    return next();
  }

  // Customer → only own profile
  if (
    loggedInUser?.role === "customer" && loggedInUser?.id === Number(userId)
  ) {
    return next();
  }

  return res.status(403).json({ message: "Forbidden" });
};
