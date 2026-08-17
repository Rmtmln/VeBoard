import UserModel from "../models/UserModelAndSchema.js";
import generateToken from "../dll/tokenGenerate.js";

const registerController = async (req, res) => {
    const { username, email, password } = req.body;


    try {
        if (!username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please fill the all fields"
            });
        }



        const user = await UserModel.create({ username, email, password });
        const tokenResult = generateToken(user._id);

        res.status(201).json({
            success: true,
            message: "user created succesfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
            },
            token: tokenResult
        });

    } catch (error) {
        console.error("error on register controller", error);


        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        if (error.code === 11000) {
            const usernameOrEmailDuplicate = Object.keys(error.keyValue)[0];

            return res.status(400).json({
                success: false,
                message: `${usernameOrEmailDuplicate} already exists`
            })
        }

        res.status(500).json({
            success: false,
            message: "server error, please try again later",
        })
    }
}

const loginController = async (req, res) => {
    let { usernameOrEmail, password } = req.body;

    try {

        if (!usernameOrEmail || !password) {
            return res.status(400).json({
                success: false,
                message: "please fill all the fields",
            });
        }

        usernameOrEmail = usernameOrEmail.trim();


        if(usernameOrEmail.length < 3 || password.length < 8){
            return res.status(400).json({
                success: false,
                message: "invalid credential" 
            });
        }

        const user = await UserModel.findOne({
            $or: [
                { email: usernameOrEmail },
                { username: usernameOrEmail }
            ]
        }).select("+password");

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "invalid credential"
            })
        }

        const isPasswordMatch = await user.matchingPassword(password);

        if (!isPasswordMatch) {
            return res.status(400).json({
                success: false,
                message: "invalid credential"
            });
        };

        const tokenResult = generateToken(user._id);

        res.status(200).json({
            success: true,
            message: "user login succesfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
            },
            token: tokenResult,
        });

    } catch (error) {
        console.error("error on login controller", error);
        res.status(500).json({
            success: false,
            message: "server error, please try again later",
        })

        
    }
}

const getMeController = async (req, res) => {

    const user = req.user

    if (!user) {
        return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    res.status(200).json({
        success: true,
        message: "valid credentials",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
        }
    });
}

export { registerController, loginController, getMeController };