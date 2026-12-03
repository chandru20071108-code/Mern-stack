
import express from "express";

import {
    createProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    uploadProductImage
} from "../controllers/productController.js";

import { uploadSingleFile } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post("/", uploadSingleFile, createProduct);

router.get("/", getProducts);
router.get("/:id", getProductById);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

router.post("/:id/upload", uploadSingleFile, uploadProductImage);

export default router;
