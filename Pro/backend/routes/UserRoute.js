
import express from "express";
import User from "../models/User.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";
import { validateUserId } from "../middleware/validateUserId.js";
import { uploadSingleFile } from "../middleware/uploadMiddleware.js";

const router = express.Router();

// CREATE USER
router.post("/", async (req, res) => {
    try {
        const user = await User.create(req.body);

        res.status(201).json({
            message: "User created successfully",
            user
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// GET ALL USERS
router.get("/", async (req, res) => {
    try {
        const users = await User.find();

        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// GET USER BY ID
router.get("/:id", validateUserId, async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// UPDATE USER
router.put("/:id", validateUserId, async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User updated successfully",
            user
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// UPLOAD FILE TO CLOUDINARY
router.post(
    "/:id/upload",
    validateUserId,
    uploadSingleFile,
    async (req, res) => {
        try {
            const user = await User.findById(req.params.id);

            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            if (!req.file) {
                return res.status(400).json({
                    message: "Please select a file"
                });
            }

            const resourceType =
                req.file.mimetype.startsWith("image/") ||
                req.file.mimetype === "application/pdf"
                    ? "image"
                    : "raw";

            const result = await new Promise((resolve, reject) => {
                const uploadStream = cloudinary.uploader.upload_stream(
                    {
                        folder: "mern-app/users",
                        resource_type: resourceType
                    },
                    (error, result) => {
                        if (error) {
                            reject(error);
                        } else {
                            resolve(result);
                        }
                    }
                );

                streamifier
                    .createReadStream(req.file.buffer)
                    .pipe(uploadStream);
            });

            // Delete previous file if available
            if (user.filePublicId) {
                await cloudinary.uploader.destroy(
                    user.filePublicId,
                    {
                        resource_type: user.fileResourceType || "image"
                    }
                );
            }

            user.fileUrl = result.secure_url;
            user.filePublicId = result.public_id;
            user.fileName = req.file.originalname;
            user.fileMimeType = req.file.mimetype;
            user.fileResourceType = resourceType;

            await user.save();

            res.status(200).json({
                message: "File uploaded successfully",
                fileUrl: result.secure_url,
                publicId: result.public_id,
                user
            });

        } catch (error) {
            res.status(500).json({
                message: error.message
            });
        }
    }
);

// DELETE USER
router.delete("/:id", validateUserId, async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        if (user.filePublicId) {
            await cloudinary.uploader.destroy(
                user.filePublicId,
                {
                    resource_type: user.fileResourceType || "image"
                }
            );
        }

        await User.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

export default router;
