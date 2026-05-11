import express from "express";
import {
  createProduct,
  getAllProducts,
  getSingleProduct,
} from "../controller/productController.js";


const router = express.Router();

router.get("/", getAllProducts);
router.get("/:id", getSingleProduct);
router.post("/create", createProduct);

export default router;
