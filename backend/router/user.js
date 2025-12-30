import express from "express";
import {
  myProfile,
  registerUser,
  userLogin,
  verifyUser,
} from "../controllers/userController.js";

import { isAuth } from "../middleware/isAuth.js";
import { addProduct } from "../controllers/prodController.js";

const router = express.Router();
console.log("Is user route working ?");

router.post("/user/register", registerUser);
router.post("/user/verify", verifyUser);
router.post("/user/userlogin", userLogin);
router.get("/user/myprofile", isAuth, myProfile);

// product routers
router.post("/product/addproduct", addProduct);

export default router;
