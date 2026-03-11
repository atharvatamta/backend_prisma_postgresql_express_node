import jwt from "jsonwebtoken";
import { prisma } from "../config/db.js";
//read the token from the request
//check if token is valid
const authMiddleware = async (req, res, next) => {
  console.log("auth middleware reached");
  let token;
  if (
    // headers have a key value pair with key being "authorization"
    //value being "bearer iohrg03j4tin"
    req.headers.authorization && //jwt are sent through headers
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.header.authorization.split(" ")[1]; //splitting into array and extracting the token
  }
  //if not found in the header lets check it in the cookies
  else if (req.cookies?.jwt) {
    token = req.cookies.jwt;
  }
  if (!token) {
    return res
    .status
      (401)
      .json({
        error: "not authorized, no token provided",
      })
  }
  try {
    //verify token and extract the userId
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      
    });
    if(!user){
        return res
        .status(401)
        .json({error: "user no longer exists"})
    }
    req.user = user
    next();
  } catch (error) {
    return  res.status(401)
    .json({error:"not authorized"})
  }
};
export default authMiddleware;
