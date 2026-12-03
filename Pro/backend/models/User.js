import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    role: {
        type: String,
        enum: ["Admin", "Member"],
        default: "Member"
    },
    createdAt: {
        type: Date,
        default: Date.now
    },

    // Cloudinary upload fields
    fileUrl: {
        type: String,
        default: ""
    },
    filePublicId: {
        type: String,
        default: ""
    },
    fileName: {
        type: String,
        default: ""
    },
    fileMimeType: {
        type: String,
        default: ""
    },
    fileResourceType: {
        type: String,
        default: ""
    }
});

const User = mongoose.model("User", userSchema);

export default User;