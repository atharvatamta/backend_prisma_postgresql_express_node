import express from "express"
import { register, login, logout } from "../controllers/authController.js";
import { addToWatchlist } from "../controllers/watchlistController.js";
import authMiddleware from "../middleware/authMiddleware.js"
const router = express.Router();


//using middleware function
router.use(authMiddleware)
//register a user
//define only what the http method is and what the path name is then pass in the controller for that route
router.post("/",addToWatchlist) 
// router.post("/login",login) 
// router.post("/logout",logout) 
export default router;