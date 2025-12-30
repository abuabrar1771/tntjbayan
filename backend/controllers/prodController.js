// add product
import { Product } from "../models/Productmodel.js";


export const addProduct = async (req, res) => {
  try {
        console.log("User's role", req.user);

    console.log("👉 Incoming headers in prodController:", req.user);
    
    // if (!req.user) {
    //   return res.status(401).json({
    //     message: "User not authenticated",
    //   });
    // }

    // 2️⃣ Admin check
    if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "Unauthorized — Admin access only",
      });
    }
    const { title, description, stock, price, mrp, category } = req.body;

    if (!title || !price) {
      return res.status(400).json({
        message: "Missing required fields",
      });
    }
    const imagevar = req.file;
    if (!imagevar) {
      res.status(400).json({
        message: "Please Upload Image File",
      });
    }
    const product = await Product.create({
      title,
      description,
      stock,
      price,
      mrp,
      category,
      image: imagevar?.path,
    });
    res.status(200).json({
      message: "Product details added Successfully",
      product,
    });
  } catch (error) {
    console.log("Error occured while adding products", error);
    res.status(500).json({
      message: error.message,
    });
  }
};
