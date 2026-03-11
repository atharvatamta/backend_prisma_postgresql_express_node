import express from "express"
import { register, login, logout } from "../controllers/authController.js";
const router = express.Router();



//register a user
//define only what the http method is and what the path name is then pass in the controller for that route
router.post("/register",register) 
router.post("/login",login) 
router.post("/logout",logout) 
export default router;