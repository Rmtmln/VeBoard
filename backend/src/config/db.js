//path config -- db.js

import mongoose from "mongoose"


//fungsi buat konek ke database
async function connectDB() {
    
    if(!process.env.MONGO_URL){
        console.error("FATAL SEKALI ERORNYA: MONGODB_URL is not defined in env file");
        process.exit(1);
    }

    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDB hass been conected")
    } catch (error) {
        console.error("Error Connecting to MONGODB",error);
        process.exit(1); //kalau gagal langsung keluar (gagal)
    }
}

export default connectDB;



