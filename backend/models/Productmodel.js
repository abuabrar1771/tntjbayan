import mongoose from "mongoose";

const prdschema = mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    stock: {
      type: Number,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    mrp: {
      type: Number,
      required: true,
    },
    image:{
        type:String,
        required:true,
    },
    sold: {
      type: Number,
      required: true,
      default: 0,
    },
    category: {
      type: String,
      required: true,
    },
    createdAt:{
        type:Date,
        default:Date.now(),
    },
  });
export const Product = mongoose.model("Product", prdschema);
