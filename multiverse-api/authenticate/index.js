import jwt from "jsonwebtoken";
import God from "../api/gods/godModel";

const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res
      .status(401)
      .json({ success: false, msg: "No authorization header" });

  const token = authHeader.split(" ")[1];
  if (!token)
    return res.status(401).json({ success: false, msg: "Token not found" });

  let decoded;
  try {
    decoded = await jwt.verify(token, process.env.SECRET);
  } catch (error) {
    return res
      .status(401)
      .json({ success: false, msg: "Invalid or expired token" });
  }

  const user = await God.findOne({ username: decoded.username });
  if (!user)
    return res.status(401).json({ success: false, msg: "God not found" });
  req.user = user;
  next();
};

export default authenticate;
