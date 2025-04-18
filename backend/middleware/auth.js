const jwt = require("jsonwebtoken");

/**
 * Middleware to authenticate requests using JWT.
 * Requires `Authorization: Bearer <token>` header.
 */
function authenticate(req, res, next) {
  const authHeader = req.headers["authorization"];

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ success: false, error: "Missing or invalid token" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Attach user data to request object
    next();
  } catch (err) {
    console.error("JWT Verification Error:", err.message);
    return res.status(403).json({ success: false, error: "Unauthorized" });
  }
}

module.exports = authenticate;

