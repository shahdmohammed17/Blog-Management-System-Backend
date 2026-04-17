import jwt from "jsonwebtoken"

export const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    "secretKey123",
    { expiresIn: "1h" }
  )
}

export const verifyToken = (token) => {
  return jwt.verify(token, "secretKey123")
}