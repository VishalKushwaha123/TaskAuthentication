import jwt from "jsonwebtoken";

export const generateToken = (userId) => {
  const authheader = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: "1m",
  });
  return authheader;
};

export const genrateRefreshToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.REFRESH_JWT_SECRET, {
    expiresIn: "7d",
  });
};
