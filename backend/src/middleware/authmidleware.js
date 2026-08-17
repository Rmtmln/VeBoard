import UserModel from "../models/UserModelAndSchema.js";
import jwt from "jsonwebtoken";

const protect = async (req, res, next) => {

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {

        try {
            const token = req.headers.authorization.split(" ")[1];

            const decode = jwt.verify(token, process.env.JWT_SECRET);


            req.user = await UserModel.findById(decode.id).select("-password");
    

            return next();
        } catch (error) {
            console.error("token verification failed", error.message);
            return res.status(401).json({
                success: false,
                message: "not authorized, token failed"
            });
        }
    }

    return res.status(401).json({
        success: false,
        message: "not authorized, token failed"
    });
}

export default protect;