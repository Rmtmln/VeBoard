//nge import lib yang di butuhkan
//path app.js 
import express from "express"
import cors from "cors";
import notesRoutes from "./routes/notesRoutes.js";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import { GREEN, RESET } from "./dll/banner.js";
import logger from "./middleware/logger.js";
import redisClient from "./config/redis.js";
import userRoutes from "./routes/userRoutes.js"

//mangggil config dotenv agar dapat baca konfigurasi di file .env
dotenv.config();

//inisialisasikan var app dengan tool express
const app = express();

//baut variabel port lalu baca port dr file env kalau ga ada langsung pake 5001 di sebelah tanda ||
const PORT = process.env.PORT || 5001;

//pasang middleware agar express dapat baca dan ngobok ngobok file json
app.use(express.json());
app.use(cors({
    origin: process.env.FRONTEND_URL,
})
);

//pasang endpoint ke routes (notesRoutes) agar gak dry endpoint
app.use("/api/notes", notesRoutes);
app.use("/api/auth", userRoutes);


//middleware buatan sendiri 
app.use(logger);


const starService = async () => {
    try {
        await connectDB();
        await redisClient.connect();
    } catch (error) {
        console.error("Failed Started Service Server ", error);
        process.exit(1);
    }
};

starService().then(() => {
    app.listen(PORT, () => {
        console.log(`Server hass been connected on port 5001`);
        console.log(`http://localhost:${PORT}`);
    });
})





