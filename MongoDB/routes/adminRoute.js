import express from "express";
import mongoose from "mongoose";
import Admin from "../model/Admin.js";

const router = express.Router();

function validateAdminId(req, res, next) {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ message: "Invalid admin ID" });
    }
    next();
}

// POST /api/admins - Create admin
router.post("/", async (req, res, next) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Name, email and password are required"
            });
        }

        const admin = await Admin.create({ name, email, password });

        res.status(201).json({
            message: "Admin created successfully",
            admin: {
                _id: admin._id,
                name: admin.name,
                email: admin.email
            }
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: "Email already exists" });
        }
        next(error);
    }
});

// GET /api/admins - Get all admins
router.get("/", async (req, res, next) => {
    try {
        const admins = await Admin.find().select("-password");
        res.status(200).json(admins);
    } catch (error) {
        next(error);
    }
});

// GET /api/admins/:id - Get admin by ID
router.get("/:id", validateAdminId, async (req, res, next) => {
    try {
        const admin = await Admin.findById(req.params.id).select("-password");

        if (!admin) {
            return res.status(404).json({ message: "Admin not found" });
        }

        res.status(200).json(admin);
    } catch (error) {
        next(error);
    }
});

export default router;
