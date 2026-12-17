const jwt = require("jsonwebtoken");

// User auth — reads userToken cookie
const authUser = (req, res, next) => {
  const token = req.cookies?.userToken;
  if (!token) {
    return res.status(401).json({ success: false, message: "Unauthorized: No token provided" });
  }
  try {
    const decoded = jwt.verify(token, process.env.SECREAT_KEY);
    if (decoded.role !== "user" && decoded.role !== "admin") {
      return res.status(403).json({ success: false, message: "Forbidden: invalid role" });
    }
    req.user = { id: decoded.userid, email: decoded.email, role: decoded.role };
    next();
  } catch {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

// Admin auth — reads adminToken cookie and enforces role
const authAdmin = (req, res, next) => {
  const token = req.cookies?.adminToken;
  if (!token) {
    return res.status(401).json({ success: false, message: "Unauthorized: admin token required" });
  }
  try {
    const decoded = jwt.verify(token, process.env.SECREAT_KEY);
    if (decoded.role !== "admin") {
      return res.status(403).json({ success: false, message: "Forbidden: admin only" });
    }
    req.admin = { id: decoded.userid, email: decoded.email, role: decoded.role };
    next();
  } catch {
    return res.status(401).json({ success: false, message: "Invalid or expired admin token" });
  }
};

module.exports = { authUser, authAdmin };