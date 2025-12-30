import express from "express";
import { isAuth } from "../middleware/isAuth.js";
import { uploadImgFile } from "../middleware/multer.js";
import { addProduct } from "../controllers/prodController.js";

const router = express.Router();

console.log("🔥 productRoutes loaded");

// router.post("/product/addProduct", isAuth, uploadImgFile, addProduct);
router.post(
  "/product/addProduct",
  (req, res, next) => {
    console.log("🔥 Product route HIT");
    next();
  },
  isAuth,
  uploadImgFile,
  addProduct
);

export default router;
