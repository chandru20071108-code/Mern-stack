
import Product from "../models/Product.js";
import streamifier from "streamifier";
import cloudinary from "../config/cloudinary.js";

// CLOUDINARY IMAGE UPLOAD
const uploadToCloudinary = (buffer) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder: "mern-app/products",
                resource_type: "image"
            },
            (error, result) => {
                if (error) reject(error);
                else resolve(result);
            }
        );

        streamifier.createReadStream(buffer).pipe(stream);
    });
};

// CREATE PRODUCT WITH IMAGE
export const createProduct = async (req, res) => {
    let uploadedPublicId = "";

    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please select a product image"
            });
        }

        const result = await uploadToCloudinary(req.file.buffer);
        uploadedPublicId = result.public_id;

        const product = await Product.create({
            name: req.body.name,
            price: Number(req.body.price),
            category: req.body.category,
            stock: Number(req.body.stock),
            availability: req.body.availability || "Available",
            imageUrl: result.secure_url,
            imagePublicId: result.public_id
        });

        res.status(201).json({
            message: "Product created successfully",
            product
        });

    } catch (error) {
        if (uploadedPublicId) {
            await cloudinary.uploader.destroy(uploadedPublicId);
        }

        res.status(400).json({
            message: error.message
        });
    }
};

// GET ALL PRODUCTS
export const getProducts = async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET PRODUCT BY ID
export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// UPDATE PRODUCT DETAILS
export const updateProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({
            message: "Product updated successfully",
            product
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// DELETE PRODUCT
export const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        if (product.imagePublicId) {
            await cloudinary.uploader.destroy(product.imagePublicId);
        }

        res.status(200).json({
            message: "Product deleted successfully"
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// UPLOAD / REPLACE PRODUCT IMAGE
export const uploadProductImage = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        if (!req.file) {
            return res.status(400).json({
                message: "Please select an image"
            });
        }

        const result = await uploadToCloudinary(req.file.buffer);

        if (product.imagePublicId) {
            await cloudinary.uploader.destroy(product.imagePublicId);
        }

        product.imageUrl = result.secure_url;
        product.imagePublicId = result.public_id;

        await product.save();

        res.status(200).json({
            message: "Product image uploaded successfully",
            product
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
