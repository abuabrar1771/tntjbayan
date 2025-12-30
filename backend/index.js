import express from "express";
import dotenv from "dotenv";
import con_db from "./database/db.js";
import Cors from "cors"

const app = express();
dotenv.config();
const port = process.env.PORT;

// MIDDLE WARES
app.use(express.json());

// import routes
import userRoutes from "./router/user.js";

import productRoutes from "./router/productroute.js"

// Using Routes
app.use("/api", userRoutes);
app.use("/api", productRoutes);

app.get("/", (req, res) => {
  res.send("<h1>Assalamu Alaikkum</h1>");
});

app.listen(port, () => {
  console.log(`Server running in Port:  ${port}`);
  con_db();
});
app.listen(port,()=>{
  Cors();
  console.log("Cors connected");
})
