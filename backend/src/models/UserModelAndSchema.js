import mongoose, { mongo } from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "username must be fill"],
        unique: true,
        trim: true,
        minlength: [3, "Minimal 3 character for username"],
        maxlength: [20, "maximal 20 character for username"]
    },
    email: {
        type: String,
        required: [true, "email must be fill"],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, "Format email tidak valid"]
    },
    password: {
        type: String,
        required: [true, "password must be fill"],
        minlength: [8, "minimal password 8 character"],
        select: false,
    },
}, {timestamps: true});

userSchema.pre("save", async function() {
    if (!this.isModified("password")) return;

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.matchingPassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

const UserModel = mongoose.model("User", userSchema);

export default UserModel;