import express from"express";
import authMiddleware from "../middleware/authMiddleware.js";
import authorizeRoles from "../middleware/authorizeRoles.js";
const router=express.Router();

router.get("/profile",authMiddleware,(req,res)=>{
    res.status(200).json({
        message:"User profile fetched successfully",
        user:req.user
    });
});
router.get("/admin",authMiddleware,authorizeRoles("admin"),(req,res)=>{
    res.status(200).json({
        message:"Admin access granted",
        user:req.user
    });
});
router.get("/member",authMiddleware,authorizeRoles("member"),(req,res)=>{
    res.status(200).json({
        message:"Member access granted",
        user:req.user
    });
});
export default router;