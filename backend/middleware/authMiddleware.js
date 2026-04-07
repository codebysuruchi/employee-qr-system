import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ msg: "No token provided" });
  }

  const token = header.split(" ")[1];

  if (!token) {
    return res.status(401).json({ msg: "Token missing after Bearer" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Will contain id, role, and potentially employeeRef
    console.log(`✅ Auth passed for ${decoded.role} id:`, decoded.id);
    next();
  } catch (error) {
    console.error("❌ Auth error:", error.message);
    res.status(401).json({ msg: "Invalid or expired token" });
  }
};

export default authMiddleware;